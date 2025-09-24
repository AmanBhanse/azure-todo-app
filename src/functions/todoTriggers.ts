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

export async function displayTodos(
  request: HttpRequest,
  context: InvocationContext
) {
  console.log("Displaying Todos", todoList);

  return { body: JSON.stringify(todoList) };
}

app.http("displayTodos", {
  methods: ["GET"],
  authLevel: "anonymous",
  handler: displayTodos,
});
