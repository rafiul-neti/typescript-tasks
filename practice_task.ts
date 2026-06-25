// task 01

type CartItem = {
  name: string;
  price: number;
  quantity?: number;
};

const calculateTotal = (cartItem: CartItem): number => {
  const { price, quantity = 1 } = cartItem;
  return price * quantity;
};

// task 02

type Person = { name: string; age: number };
type JobDetails = { role: string; salary: number };
type Employee = Person & JobDetails;

function getProfile(emp: Employee): string {
  return `Name: ${emp.name}, Role: ${emp.role}`;
}

// task 03

type UserResponse = {
  info?: {
    address?: {
      zipCode?: string;
    };
  };
};

const getZipCode = (res: UserResponse): string => {
  return res.info?.address?.zipCode ?? "00000";
};

// task 04

let secretValue: unknown = "typescript is awesome";
const upperValue: string = (secretValue as string).toUpperCase();

// task 05

function logLength<T extends { length: number }>(input: T): number {
  return input.length;
}

// task 06

function getProductProp<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

// task 07

const Colors = { Primary: "RED", Secondary: "BLUE" } as const;
type ValidColor = (typeof Colors)[keyof typeof Colors];
function setColor(c: ValidColor) {
  console.log(`Setting color to ${c}`);
}

// task 08

interface MyDocument {
  title: string;
  content: string;
  author: string;
}

type Draft<T> = {
  readonly [key in keyof T]?: T[key];
};

const myDraft: Draft<MyDocument> = { title: "dtaft 1" };

// task 09

type DataType<T> = T extends any[] ? "Large" : "Small";

// Final Task

interface UserAccount {
  id: number;
  username: string;
  password: string;
}

type PublicUser = Omit<UserAccount, "password">;
