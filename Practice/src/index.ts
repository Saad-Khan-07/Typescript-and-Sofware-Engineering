// // // // Function for strings
// // // function getFirstString(v: string) {
// // //     return v;
// // // }

// // // // Function for numbers
// // // function getFirstNumber(v: number) {
// // //     return v;
// // // }

// // // const getstring = getFirstString("Alice"); // Returns string
// // // const age = getFirstNumber(25);          // Returns number

// // // console.log(`String Value: ${getstring}, Type: ${typeof getstring}`);
// // // console.log(`Number Value: ${age}, Type: ${typeof age}`);

// // function getFirst<T>(v: T): T {
// //     return v;
// // }

// // const getstring = getFirst<string>("Alice"); // T becomes 'string'
// // const age = getFirst<number>(25);            // T becomes 'number'

// // console.log(`String Value: ${getstring}, Type: ${typeof getstring}`);
// // console.log(`Number Value: ${age}, Type: ${typeof age}`);

// // /* The commented code snippet defines a generic function named `smth` that takes two parameters:
// // `value` of type `Type` and `obj` of type `SomeObject`. The function returns a value of the same type
// // `Type` as the input value. */

// // // function smth<Type>(value: Type, obj: SomeObject): Type {
// // //     return value;
// // // }

// // // const input = document.querySelector<HTMLInputElement>('.input');
// // // console.log(input?.value)

// // const arr = [1,2,3,4,5]

// // arr.map(item => item+1)

// // const map = new Map<string, number>([['one', 1], ['two', 2]]);
// // console.log(map)

// // map.set("1",1)

// // const map2  = new Map()

// // // type Type = {
// // //     name: string
// // //     age: number
// // // }

// // const obj: {name: string, age: number} = {
// //     name: "John",
// //     age: 30
// // }

// // type ApiResponse<T> = {
// //   success: boolean;
// //   data: T;
// //   message?: string;
// // };

// // type User = {
// //   id: number;
// //   name: string;
// //   email: string;
// // };

// // type Product = {
// //   id: number;
// //   title: string;
// //   price: number;
// // };

// // const userResponse: ApiResponse<User> = {
// //   success: true,
// //   data: {
// //     id: 1,
// //     name: "Saad",
// //     email: "saad@email.com"
// //   }
// // };

// // const productResponse: ApiResponse<Product> = {
// //   success: true,
// //   data: {
// //     id: 101,
// //     title: "Laptop",
// //     price: 75000
// //   }
// // };

// // type DType<T = {status: number}> = {
// //     data: T
// //     message: string
// // }

// // const res1: DType = {
// //     data: {
// //         status: 404
// //     },
// //     message: "User data"
// // }

// // interface Point {
// //   x: number;
// //   y: number;
// // }

// // function logPoint(p: Point) {
// //   console.log(`${p.x}, ${p.y}`);
// // }

// // // This object is NEVER told it is a "Point"
// // const myObj = { x: 10, y: 20, z: 5 };

// // // It works! The compiler sees it has 'x' and 'y' (the required structure).
// // logPoint(myObj);

// // class Content { title: string = "Generic"; }
// // class Video extends Content { duration: number = 60; }

// // interface ContentPlugin {
// //   getContent: () => Content; // Returns a General type
// // }

// // const YouTubePlugin: ContentPlugin = {
// //   // COVARIANCE: We return a 'Video' (Specific)
// //   // where a 'Content' (General) was expected.
// //   getContent: () => new Video()
// // };

// // const item = YouTubePlugin.getContent();
// // console.log(item.title); // This is safe!

// // //contravariane

// // interface AppEvent { timestamp: number; }
// // interface MouseEvent extends AppEvent { x: number; y: number; }

// // // A general function that logs ANY app event
// // function globalLogger(e: AppEvent) {
// //   console.log(`Event happened at ${e.timestamp}`);
// // }

// // // A function type that specifically expects a MouseEvent
// // type MouseEventHandler = (e: MouseEvent) => void;

// // // CONTRAVARIANCE: We use a General function (globalLogger)
// // // in a place that expects a Specific function (MouseEventHandler).
// // const onClick: MouseEventHandler = globalLogger;

// // // It's safe! The 'onClick' will only ever receive MouseEvents,
// // // and our logger knows how to handle at least the base 'AppEvent' parts.

// // optional vs default parameters

// // function alertmsg(message: string, link?: string, priority: string = "high"){
// //   console.log("message: ", message)
// //   if(link)
// //   console.log("link: ", link)
// //   console.log("priority: ", priority)
// // }

// // alertmsg("welcome1", "example.com", "low")
// // alertmsg("welcome2", undefined, "low")
// // alertmsg("welcome3")

// // //rest op ...

// // function logEvent(message: string, ...tags: string[]) {
// //   console.log(`Message: ${message}`);

// //   if (tags.length > 0) {
// //     // tags is treated as a standard array
// //     console.log(`Tags: ${tags.join(", ")}`);
// //   }
// // }

// // // 1. Passing zero rest arguments
// // logEvent("User logged out");

// // // 2. Passing multiple rest arguments
// // logEvent("Login failed", "auth", "security", "attempt-5");

// // type OrderStatus = "placed" | "shipped" | "delivered";

// // function orderStatus(status: OrderStatus){
// //   console.log(`Order status: ${status}`);
// // }

// // orderStatus("placed");

// // interface User {
// //   id: string;
// //   name: string;
// // }

// // interface Permissions {
// //   canDelete: boolean;
// //   adminLevel: number;
// // }

// // // INTERSECTION: Admin is BOTH a User AND has Permissions
// // type Admin = User & Permissions;

// // const superUser: Admin = {
// //   id: "ADMIN-01",
// //   name: "Sarah",
// //   canDelete: true,
// //   adminLevel: 10
// // };

// // NEVER TYPE

// type PaymentMethod = "CreditCard" | "PayPal";

// function processPayment(method: PaymentMethod) {
//   switch (method) {
//     case "CreditCard":
//       return "Processing card...";
//     case "PayPal":
//       return "Redirecting to PayPal...";
//     default:
//       // This line is currently impossible to reach.
//       // So 'method' here is typed as 'never'.
//       const _exhaustiveCheck: never = method;
//       return _exhaustiveCheck;
//   }
// }

// // console.log(processPayment("CreditCard"));
// // console.log(processPayment("Bitcoin"));
// // console.log(processPayment("Bitcoin")); // Error: Argument of type '"Bitcoin"' is not assignable to parameter of type 'PaymentMethod'.

// function thisisafunction(v: any) {
//   if (typeof v === "string") {
//     console.log("string");
//   } else if (typeof v === "number") {
//     console.log("number");
//   }
// }

// thisisafunction("hello");
// thisisafunction(123);

// function isString(value: any): value is string {
//   return typeof value === "string";
// }

// // console.log(isString("hello")) // true
// // console.log(isString(123))     // false

// //Interfaces - keyof

// // interface User {
// //   id: number;
// //   name: string;
// // }

// // keyof User = "id" | "name"
// type UserKeys = keyof User;

// // T[K] -> User["name"] = string
// type NameType = User["name"];

// //Template Literal Types

// type Direction = "left" | "right";
// type Margin = `margin-${Direction}`;
// // Result: "margin-left" | "margin-right"

// // If T is a function, "infer" its return type R
// type GetReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

// const sayHi = () => "Hello!";
// type Result = GetReturnType<typeof sayHi>; // Result is 'string'

// enum Status {
//   Active = "ACTIVE",
//   Inactive = "INACTIVE",
// }

// let value: unknown = "Hello World";

// // value.toUpperCase(); // ERROR: Object is of type 'unknown'

// if (typeof value === "string") {
//   // Inside this block, value is narrowed to 'string'
//   // console.log(value.toUpperCase()); // Works!
// }

// async function getNASADataAny() {
//   const response = await fetch(
//     "https://api.nasa.gov/neo/rest/v1/feed?start_date=2025-10-01&end_date=2025-10-02&api_key=QGrmaScRQgESndsXQzinf9e2YIzo7bV6KeFkqpxN"
//   );
//   const data: any = await response.json();

//   console.log(data.total_elements);

//   // console.log(data.near_earth_objects.map((obj: any) => obj.id));
// }

// getNASADataAny();

// interface NASAAppResponse {
//   element_count: number;
//   near_earth_objects: {
//     [date: string]: Asteroid[]; // Dictionary where key is a date string
//   };
// }

// interface Asteroid {
//   name: string;
//   absolute_magnitude_h: number;
//   is_potentially_hazardous_asteroid: boolean;
// }

// async function getNASADataSafe() {
//   const response = await fetch(
//     "https://api.nasa.gov/neo/rest/v1/feed?start_date=2025-10-01&end_date=2025-10-02&api_key=QGrmaScRQgESndsXQzinf9e2YIzo7bV6KeFkqpxN"
//   );
//   const data = (await response.json()) as NASAAppResponse;

//   // Error caught! TS says: "Property 'total_elements' does not exist on NASAAppResponse"
//   // console.log(data.total_elements);

//   // Error caught! TS says: "near_earth_objects is an object, not an array"
//   // data.near_earth_objects.map(...)

//   // Correct way:
//   Object.values(data.near_earth_objects).forEach((dateArray) => {
//     dateArray.forEach((asteroid) => console.log(asteroid.name));
//   });
// }

// // var smobj = {
// //   1: {name: "Saad",
// //   age: 30,
// //   id: 101},
// //     2: {name: "Ali",
// //   age: 25,
// //   id: 102}
// // }

// // smobj.map((obj: any) => obj.id);

// function isNasaResponse(obj: any): obj is NASAAppResponse {
//   return obj && typeof obj.element_count === "number";
// }

// async function fetching() {
//   const response = await fetch(
//     "https://api.nasa.gov/neo/rest/v1/feed?start_date=2025-10-01&end_date=2025-10-02&api_key=QGrmaScRQgESndsXQzinf9e2YIzo7bV6KeFkqpxN"
//   );
//   const rawData = await response.json(); // Type is unknown

//   if (isNasaResponse(rawData)) {
//     console.log(rawData.element_count); // Now TS knows it's NASAAppResponse
//   } else {
//     console.error("API returned unexpected format");
//   }
// }

// fetching();

// interface Asteroid {
//   name: string;
//   is_potentially_hazardous_asteroid: boolean;
// }

// interface NASAAppResponse {
//   element_count: number;
//   near_earth_objects: { [key: string]: Asteroid[] };
// }

// /**
//  * TYPE GUARD FUNCTION
//  * Returns a "Type Predicate" (val is NASAAppResponse)
//  */
// function isValidNasaResponse(val: unknown): val is NASAAppResponse {
//   return (
//     // 1. Check if value is not null and is an object
//     typeof val === "object" &&
//     val !== null &&
//     // 2. Check if the required attribute 'element_count' exists and is a number
//     "element_count" in val &&
//     typeof (val as any).element_count === "number" &&
//     // 3. Check if 'near_earth_objects' exists
//     "near_earth_objects" in val &&
//     typeof (val as any).near_earth_objects === "object"
//   );
// }

// async function fetchAsteroids() {
//   const response = await fetch("https://api.nasa.gov/...");
//   const rawData: unknown = await response.json();

//   if (isValidNasaResponse(rawData)) {
//     // INSIDE THIS BLOCK:
//     // TypeScript now knows rawData is 'NASAAppResponse'
//     // You get full autocomplete and safety!
//     console.log(`Success! Found ${rawData.element_count} asteroids.`);

//     const dates = Object.keys(rawData.near_earth_objects);
//     console.log(`First date recorded: ${dates[0]}`);
//   } else {
//     // INSIDE THIS BLOCK:
//     // rawData is still 'unknown'.
//     // If you try rawData.element_count here, TypeScript will throw an error.
//     console.error("Data integrity check failed: Invalid API format.");
//   }
// }

// type User = { name: string };
// type Admin = { name: string; role: string };

// // function print(u: User | Admin) {
// //   console.log(u.role); // ❌
// // }

// function print(u: User | Admin) {
//   if ("role" in u) {
//     console.log(u.role);
//   }
// }

// //overcomplicating generics

// // function wrap<T extends object | null | undefined>(x: T): T {
// //   return x;
// // }

// //not really needed generics
// function wrap<T>(x: T): T {
//   return x;
// }

// async function fetchUser(id: number) {
//   const response = await fetch(
//     `https://jsonplaceholder.typicode.com/users/${id}`
//   );
//   return response.json();
// }

// interface TA {
//   street: string;
//   suite: string;
//   city: string;
//   zipcode: string;
//   geo: {
//     lat: string;
//     lng: string;
//   };
// }

// interface TC {
//   name: string;
//   catchPhrase: string;
//   bs: string;
// }

// interface UserData<TypeAddress, TypeCompany> {
//   id: number;
//   name: string;
//   username: string;
//   email: string;
//   address: TypeAddress;
//   phone: string;
//   website: string;
//   company: TypeCompany;
// }

// async function runConcurrentTasks() {
//   console.time("Concurrency");

//   // These start at the same time and overlap
//   // Add the [] here to indicate an array of results
//   const [user1, user2, user3] = await Promise.all<UserData<TA, TC>>([
//     fetchUser(1) as Promise<UserData<TA, TC>>,
//     fetchUser(2) as Promise<UserData<TA, TC>>,
//     fetchUser(3) as Promise<UserData<TA, TC>>,
//   ]);

//   console.timeEnd("Concurrency");
//   console.log("Users fetched:", user1.name, user2.name, user3.name);
// }

// runConcurrentTasks();

// // interface User {
// //   id: number;
// //   name: string;
// // }

// // const fetchUser = async (id: number): Promise<User> => {
// //   const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
// //   if (!response.ok) throw new Error(`Failed to fetch user ${id}`);
// //   return response.json();
// // };

// async function runComparison() {
//   console.log("--- Starting Fetch Comparison ---");

//   // 1. THE SLOW WAY (Sequential)
//   // We wait for user 1 to finish COMPLETELY before starting user 2.
//   const startSlow = performance.now();

//   const u1 = await fetchUser(1);
//   const u2 = await fetchUser(2);

//   const endSlow = performance.now();
//   console.log(`Sequential Time: ${(endSlow - startSlow).toFixed(2)}ms`);

//   // 2. THE GOOD WAY (Parallel / Concurrent)
//   // We fire both requests at the same time.
//   const startFast = performance.now();

//   // Promise.all starts all requests simultaneously
//   const [user1, user2] = await Promise.all([fetchUser(1), fetchUser(2)]);

//   const endFast = performance.now();
//   console.log(`Parallel Time: ${(endFast - startFast).toFixed(2)}ms`);

//   console.log(`Time Saved: ${(endSlow - startSlow - (endFast - startFast)).toFixed(2)}ms`);
// }

// runComparison();

// class ListManager {
//   private items: string[] = [];

//   // Adds a single item
//   add(item: string) {
//     this.items.push(item);
//   }

//   // Fragile Method: It currently calls 'this.add' in a loop.
//   // If a developer changes this to 'this.items.push(...items)',
//   // the child class below will stop counting correctly.

//   addRange(items: string[]) {
//     this.items.push(...items);
//   }

//   getItems() {
//     return [...this.items];
//   }
// }

// class CountedList extends ListManager {
//   public count = 0;

//   // We override 'add' to keep track of how many items are added
//   override add(item: string) {
//     this.count++;
//     super.add(item);
//   }
// }

// // --- Execution ---
// const list = new CountedList();
// list.addRange(["a", "b"]);

// console.log(`Current Count: ${list.count}`); // Output: 2
// console.log(`Items in list: ${list.getItems()}`); // Output: a,b

class Animal { name: string = "Animal"; }
class Dog extends Animal { bark(): void { console.log("Woof!"); } }
class Cat extends Animal { meow(): void { console.log("Meow!"); } }

// 1. INVARIANCE
// In TypeScript, Arrays are actually covariant, but for this example, 
// let's treat a Type alias as Invariant to show the concept.
type Invariant<T> = {
    getValue: () => T;
    setValue: (val: T) => void;
};

let animalBox: Invariant<Animal> = {
    getValue: () => new Animal(),
    setValue: (a: Animal) => console.log(a.name)
};
let dogBox: Invariant<Dog> = {
    getValue: () => new Dog(),
    setValue: (d: Dog) => d.bark()
};

// animalBox = dogBox; // ERROR: Invariant. 
// Why? If we allowed this, someone could call animalBox.setValue(new Cat()), 
// but the underlying dogBox only knows how to .bark()!


// 2. COVARIANCE (Return Types)
// "Out" position: A function that returns a Dog can be used as a function that returns an Animal.
type Producer<T> = () => T;

let dogProducer: Producer<Dog> = () => new Dog();
let animalProducer: Producer<Animal> = dogProducer; // VALID: Covariance

const myAnimal = animalProducer(); // Works! I expected an Animal, I got a Dog (which is an Animal).


// 3. CONTRAVARIANCE (Parameter Types)
// "In" position: A function that handles any Animal can be used as a function that handles a Dog.
type Consumer<T> = (arg: T) => void;

let animalConsumer: Consumer<Animal> = (a: Animal) => console.log(a.name);
let dogConsumer: Consumer<Dog> = animalConsumer; // VALID: Contravariance

dogConsumer(new Dog()); // Works! The function expected any Animal, and I gave it a Dog.