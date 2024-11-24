## Architecture

### Presentation Layer

#### Router
A Router is a class that receives a request from the client and routes it to the
appropriate Controller. It is responsible for parsing the request and extracting
the parameters that are needed by the Controller.

#### Controller
A Controller is a class that handles the request received from the Router. It
is responsible for validating the data passed in the request and for calling the
appropriate Command. The Controller is also responsible for returning the result
of the Command to the client.
* validates the data passed in the request;
* converts request DTO to Parameters and passes them to the Command;
* executes the Command with the Parameters;
* converts the result of the Command to a response DTO and returns it to the
  client;
* is responsible for handling exceptions and returning the appropriate response;

### Application Layer

#### Command
A Command is a class that represents an action that the application should
perform. A Command is built around a UseCase and is used to pass the
parameters to the UseCase and to return the result of the UseCase. While a
UseCase performs the business logic, a Command could perform some kind of
application logic, like validation, logging, etc.
* cannot contain business logic;
* can contain application logic.

#### DomainEventHandler
A DomainEventHandler is a class that listens to DomainEvents and, like a Command,
it could perform some kind of application logic, and delegates the business
logic to the UseCase.

#### InfrastructureEventHandler
An InfrastructureEventHandler is a class that listens to InfrastructureEvents
and delegates the handling of these events to the appropriate UseCase or other
application logic.

#### DataTransferObject (DTO)
A DTO is a class that is used to transfer data between the Presentation and
Application layers. It is also fine to use DTOs to transfer data between the
other layers, but it is not recommended to use DTOs to transfer data between the
Application and Domain layers in order to keep the Domain layer clean.
* a plain data structure that does not contain any methods;
* used to transfer data between Presentation and Application layers;
* in rare cases, could be used to transfer data between other layers;

### Domain Layer

#### AggregateRoot
As defined in DDD, an Aggregate is a cluster of associated objects that are
treated as a unit for the purpose of data changes. Each Aggregate has a root and
a boundary. The boundary defines what is inside the Aggregate. The root is a
single, specific Entity contained in the Aggregate.
* implements all the business logic that could be defined for the Aggregate; for
  business logic that spans multiple Aggregates, use a Use Case;
* implements invariants that must be maintained for the Aggregate to be valid;
* is responsible for enforcing the invariants of the Aggregate;
* is responsible for managing the lifecycle, consistency, state, and identity
  of the Aggregate;
* operates on the Entities and Value Objects that are part of the Aggregate;
* dispatches DomainEvents when significant changes occur, that is part of
  maintaining the consistency and integrity of the aggregate.

#### Entity
An Entity is an object that is not defined by its attributes, but rather by an
identity like a DB primary key, phone number, social security number, etc.
Entities have a lifecycle and are mutable. Two Entities are considered equal if
they have the same identity. An Entity should be managed by an AggregateRoot; if
it is not applicable and the Entity should be managed independently, it should
be an AggregateRoot.

#### Params
A Params is a class that contains the parameters that are needed by a UseCase.
Params is like a DTO, but it is used only by the Domain layer and is not exposed
to the Presentation or Infrastructure layers.

#### UseCase
A UseCase is a class that contains the business logic for a specific use case
that spans multiple Aggregates. Each UseCase implements a specific business rule
or operation.
* if a business rule could be implemented in a single Aggregate, it should be
  implemented in the AggregateRoot;
* performs validation of business rules that span multiple Aggregates;

#### Contract
A UseCase uses a Contract to break the dependency between the UseCase and the
Service or Repository that provides the data. The Contract is an interface that
defines the methods that the UseCase needs to interact with the Service or
Repository.

#### ValueObject
A Value Object is an immutable object that represents a specific value with no
identity.

#### DomainEvent
A DomainEvent is an event that is raised by an AggregateRoot when a significant
change occurs. It is used to communicate between Aggregates or to trigger
side-effects.

### Infrastructure

#### Service
A Service implements UseCase Contracts. It interacts with the Repository(ies) to
retrieve and store data as expected by the UseCase. It is also responsible for
managing transactions.
* cannot contain business logic;
* manages the transactions if
* could use more than one Repository to retrieve and store data;
* could delegate transaction management to the Repository;
* converts the data from the Repository to the data expected by the UseCase
  if needed;

#### Repository
A Repository is an interface that defines the methods to interact with the
persistence layer.
* could be built on top of a DataSource or interact with a data source directly;
* could implement caching, logging, etc;
* could manage the transactions if Service does not;

#### DataSource
A DataSource feeds the Repository with data. It could be a database, a file, a
web service, etc.

#### Model (DataObject, DO)
A Model is a class that represents the data that is stored in the DataSource.

#### InfrastructureEvent
An InfrastructureEvent is an event that is raised by the Infrastructure layer
when a significant change occurs. It is used to communicate between the
Infrastructure layer and the Domain layer or to trigger side-effects.
