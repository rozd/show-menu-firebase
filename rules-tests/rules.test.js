const fs = require('fs');
const path = require('path');
const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require('@firebase/rules-unit-testing');
const { doc, getDoc, setDoc, updateDoc, deleteDoc, addDoc, collection, writeBatch } = require('firebase/firestore');

let env;

const ALICE = 'alice';
const BOB = 'bob';

beforeAll(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-show-menu-rules',
    firestore: {
      rules: fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8'),
      host: '127.0.0.1',
      port: 9112,
    },
  });
});

afterAll(async () => env.cleanup());

// Seed what the backend (Admin) owns: account a1 owned by alice, a place and a menu in it.
beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'accounts/a1'), { name: 'A1', creator: ALICE, placeIds: ['p1'] });
    await setDoc(doc(db, `accounts/a1/permissions/${ALICE}`), { role: 'owner', permissions: [] });
    await setDoc(doc(db, 'accounts/a1/subscriptions/s1'), { status: 'active' });
    await setDoc(doc(db, 'accounts/a1/checkout-sessions/c1'), { status: 'pending' });
    await setDoc(doc(db, 'accounts/a1/invoices/i1'), { status: 'paid' });
    await setDoc(doc(db, 'accounts/a1/orders/o1'), { status: 'paid' });
    await setDoc(doc(db, 'accounts/a2'), { name: 'A2', creator: BOB });
    await setDoc(doc(db, `accounts/a2/permissions/${BOB}`), { role: 'owner', permissions: [] });
    await setDoc(doc(db, 'places/p1'), { accountId: 'a1', slug: 'cafe', name: 'Cafe', menuIds: ['m1'] });
    await setDoc(doc(db, 'menus/m1'), { accountId: 'a1', placeId: 'p1', name: 'Menu' });
    await setDoc(doc(db, 'menus/m1/items/i1'), { name: 'Tea' });
    await setDoc(doc(db, 'plans/pl1'), { name: 'Basic' });
    await setDoc(doc(db, `users/${ALICE}`), { email: 'a@x.com' });
    await setDoc(doc(db, 'settings/mappings/places/cafe'), { placeId: 'p1' });
    await setDoc(doc(db, 'settings/currencies/place/p1'), { code: 'USD' });
    await setDoc(doc(db, 'invoices/legacy'), { status: 'paid' });
  });
});

const as = (uid) => env.authenticatedContext(uid).firestore();
const anon = () => env.unauthenticatedContext().firestore();

describe('default deny', () => {
  test('unknown and backend-only top-level collections are closed', async () => {
    await assertFails(getDoc(doc(as(ALICE), 'invoices/legacy')));
    await assertFails(setDoc(doc(as(ALICE), 'outbox/x'), { a: 1 }));
    await assertFails(getDoc(doc(as(ALICE), 'inbox_records/x')));
  });
});

describe('plans', () => {
  test('signed-in read, never write; anonymous denied', async () => {
    await assertSucceeds(getDoc(doc(as(ALICE), 'plans/pl1')));
    await assertFails(getDoc(doc(anon(), 'plans/pl1')));
    await assertFails(setDoc(doc(as(ALICE), 'plans/pl2'), { name: 'x' }));
    await assertFails(updateDoc(doc(as(ALICE), 'plans/pl1'), { name: 'x' }));
  });
});

describe('users', () => {
  test('read own only, never write', async () => {
    await assertSucceeds(getDoc(doc(as(ALICE), `users/${ALICE}`)));
    await assertFails(getDoc(doc(as(BOB), `users/${ALICE}`)));
    await assertFails(updateDoc(doc(as(ALICE), `users/${ALICE}`), { accounts: ['a2'] }));
    await assertFails(setDoc(doc(as(ALICE), 'users/new'), { a: 1 }));
  });
});

describe('accounts', () => {
  test('create requires creator == caller (S08)', async () => {
    await assertSucceeds(addDoc(collection(as(ALICE), 'accounts'), { name: 'N', creator: ALICE }));
    await assertFails(addDoc(collection(as(ALICE), 'accounts'), { name: 'N', creator: BOB }));
    await assertFails(addDoc(collection(anon(), 'accounts'), { name: 'N', creator: ALICE }));
    await assertFails(addDoc(collection(as(ALICE), 'accounts'), { name: 'N', creator: ALICE, extra: 1 }));
    await assertFails(addDoc(collection(as(ALICE), 'accounts'), { creator: ALICE }));
  });

  test('read: members and the creator only', async () => {
    await assertSucceeds(getDoc(doc(as(ALICE), 'accounts/a1')));
    await assertFails(getDoc(doc(as(BOB), 'accounts/a1')));
    await assertFails(getDoc(doc(anon(), 'accounts/a1')));
  });

  test('update: only placeIds, only by an editor', async () => {
    await assertSucceeds(updateDoc(doc(as(ALICE), 'accounts/a1'), { placeIds: ['p1', 'p2'] }));
    await assertFails(updateDoc(doc(as(ALICE), 'accounts/a1'), { creator: BOB }));
    await assertFails(updateDoc(doc(as(ALICE), 'accounts/a1'), { name: 'renamed' }));
    await assertFails(updateDoc(doc(as(BOB), 'accounts/a1'), { placeIds: [] }));
  });

  test('delete is denied', async () => {
    await assertFails(deleteDoc(doc(as(ALICE), 'accounts/a1')));
  });

  test('permissions: read own doc only; no client writes', async () => {
    await assertSucceeds(getDoc(doc(as(ALICE), `accounts/a1/permissions/${ALICE}`)));
    await assertFails(getDoc(doc(as(BOB), `accounts/a1/permissions/${ALICE}`)));
    await assertFails(setDoc(doc(as(BOB), `accounts/a1/permissions/${BOB}`), { role: 'owner', permissions: [] }));
    await assertFails(setDoc(doc(as(ALICE), `accounts/a1/permissions/${BOB}`), { role: 'owner', permissions: [] }));
    await assertFails(deleteDoc(doc(as(ALICE), `accounts/a1/permissions/${ALICE}`)));
  });

  test('subscriptions and checkout-sessions: members read, nobody writes', async () => {
    for (const p of ['accounts/a1/subscriptions/s1', 'accounts/a1/checkout-sessions/c1']) {
      await assertSucceeds(getDoc(doc(as(ALICE), p)));
      await assertFails(getDoc(doc(as(BOB), p)));
      await assertFails(updateDoc(doc(as(ALICE), p), { status: 'success' }));
      await assertFails(deleteDoc(doc(as(ALICE), p)));
    }
    await assertFails(setDoc(doc(as(ALICE), 'accounts/a1/subscriptions/s2'), { status: 'active' }));
  });

  test('orders and invoices are backend only', async () => {
    await assertFails(getDoc(doc(as(ALICE), 'accounts/a1/invoices/i1')));
    await assertFails(getDoc(doc(as(ALICE), 'accounts/a1/orders/o1')));
    await assertFails(setDoc(doc(as(ALICE), 'accounts/a1/invoices/i1'), { status: 'paid' }));
  });
});

describe('places', () => {
  test('public read', async () => {
    await assertSucceeds(getDoc(doc(anon(), 'places/p1')));
  });

  test('create/update only by an editor of the account', async () => {
    await assertSucceeds(setDoc(doc(as(ALICE), 'places/p9'), { accountId: 'a1', slug: 's', name: 'n' }));
    await assertFails(setDoc(doc(as(BOB), 'places/p9'), { accountId: 'a1', slug: 's', name: 'n' }));
    await assertFails(setDoc(doc(anon(), 'places/p9'), { accountId: 'a1', slug: 's', name: 'n' }));
    await assertSucceeds(updateDoc(doc(as(ALICE), 'places/p1'), { menuIds: ['m1', 'm2'] }));
    await assertFails(updateDoc(doc(as(BOB), 'places/p1'), { menuIds: [] }));
    await assertFails(updateDoc(doc(as(ALICE), 'places/p1'), { accountId: 'a2' }));
    await assertFails(deleteDoc(doc(as(ALICE), 'places/p1')));
  });

  test('a fresh account creator can build a place before the permission doc exists', async () => {
    const db = as('carol');
    const account = await assertSucceeds(addDoc(collection(db, 'accounts'), { name: 'C', creator: 'carol' }));
    await assertSucceeds(setDoc(doc(db, 'places/pc'), { accountId: account.id, slug: 'c', name: 'C' }));
  });

  test('createPlaceInAccount batch: place + slug mapping + account.placeIds', async () => {
    const db = as(ALICE);
    const batch = writeBatch(db);
    batch.set(doc(db, 'places/p2'), { accountId: 'a1', slug: 'bar', name: 'Bar' });
    batch.set(doc(db, 'settings/mappings/places/bar'), { placeId: 'p2' });
    batch.update(doc(db, 'accounts/a1'), { placeIds: ['p1', 'p2'] });
    await assertSucceeds(batch.commit());
  });

  test('a slug mapping to a place of someone else is rejected', async () => {
    await assertFails(setDoc(doc(as(BOB), 'settings/mappings/places/steal'), { placeId: 'p1' }));
    await assertFails(setDoc(doc(as(BOB), 'settings/mappings/places/cafe'), { placeId: 'p1' }));
  });

  test('place permissions: own read only', async () => {
    await assertFails(setDoc(doc(as(ALICE), `places/p1/permissions/${ALICE}`), { role: 'owner' }));
  });
});

describe('menus', () => {
  test('public read incl. items', async () => {
    await assertSucceeds(getDoc(doc(anon(), 'menus/m1')));
    await assertSucceeds(getDoc(doc(anon(), 'menus/m1/items/i1')));
  });

  test('create/update/items by an editor only', async () => {
    await assertSucceeds(setDoc(doc(as(ALICE), 'menus/m2'), { accountId: 'a1', placeId: 'p1', name: 'M2' }));
    await assertFails(setDoc(doc(as(BOB), 'menus/m2'), { accountId: 'a1', placeId: 'p1', name: 'M2' }));
    await assertSucceeds(addDoc(collection(as(ALICE), 'menus/m1/items'), { name: 'Coffee' }));
    await assertSucceeds(addDoc(collection(as(ALICE), 'menus/m1/categories'), { name: 'Hot' }));
    await assertSucceeds(setDoc(doc(as(ALICE), 'menus/m1/discounts/i1'), { percent: 10 }));
    await assertFails(addDoc(collection(as(BOB), 'menus/m1/items'), { name: 'Coffee' }));
    await assertFails(addDoc(collection(anon(), 'menus/m1/items'), { name: 'Coffee' }));
    await assertFails(updateDoc(doc(as(ALICE), 'menus/m1'), { accountId: 'a2' }));
  });

  test('menu permissions and unknown subcollections: no client access', async () => {
    await assertFails(setDoc(doc(as(ALICE), `menus/m1/permissions/${ALICE}`), { role: 'owner' }));
    await assertFails(getDoc(doc(as(ALICE), 'menus/m1/secrets/x')));
  });
});

describe('settings', () => {
  test('public read', async () => {
    await assertSucceeds(getDoc(doc(anon(), 'settings/mappings/places/cafe')));
    await assertSucceeds(getDoc(doc(anon(), 'settings/currencies/place/p1')));
  });

  test('write only by an editor of the owning account', async () => {
    await assertSucceeds(setDoc(doc(as(ALICE), 'settings/currencies/place/p1'), { code: 'EUR' }));
    await assertSucceeds(setDoc(doc(as(ALICE), 'settings/palette/menu/m1'), { primary: 1 }));
    await assertSucceeds(setDoc(doc(as(ALICE), 'settings/currencies/account/a1'), { code: 'EUR' }));
    await assertFails(setDoc(doc(as(BOB), 'settings/currencies/place/p1'), { code: 'EUR' }));
    await assertFails(setDoc(doc(as(BOB), 'settings/palette/menu/m1'), { primary: 1 }));
    await assertFails(setDoc(doc(as(BOB), 'settings/currencies/account/a1'), { code: 'EUR' }));
    await assertFails(setDoc(doc(anon(), 'settings/currencies/place/p1'), { code: 'EUR' }));
  });

  test('existing slug mapping cannot be overwritten or deleted', async () => {
    await assertFails(setDoc(doc(as(ALICE), 'settings/mappings/places/cafe'), { placeId: 'p1' }));
    await assertFails(deleteDoc(doc(as(ALICE), 'settings/mappings/places/cafe')));
  });
});
