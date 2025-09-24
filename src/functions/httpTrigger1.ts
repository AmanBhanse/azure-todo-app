import {
  app,
  HttpRequest,
  HttpResponseInit,
  InvocationContext,
} from "@azure/functions";

type TodoItem = {
  title: string;
  done: boolean;
};

const initialItems: TodoItem[] = [
  { title: "Learn Azure Functions", done: true },
  { title: "Build an app", done: false },
  { title: "Deploy to Azure", done: false },
];

const todoList: TodoItem[] = [...initialItems];

export async function httpTrigger1(
  request: HttpRequest,
  context: InvocationContext
): Promise<HttpResponseInit> {
  context.log(`Http function processed request for url "${request.url}"`);

  const name = request.query.get("name") || (await request.text()) || "world";

  return { body: `Hello, ${name}!` };
}

export async function displayTodos(
  request: HttpRequest,
  context: InvocationContext
) {
  console.log("Displaying Todos", todoList);

  return { body: JSON.stringify(todoList) };
}

app.http("httpTrigger1", {
  methods: ["GET", "POST"],
  authLevel: "anonymous",
  handler: httpTrigger1,
});

app.http("displayTodos", {
  methods: ["GET"],
  authLevel: "anonymous",
  handler: displayTodos,
});
