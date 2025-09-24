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
  return { body: JSON.stringify(todoList) };
}

export async function addTodoItem(
  request: HttpRequest,
  context: InvocationContext
): Promise<HttpResponseInit> {
  const title = request.query.get("title");

  if (!title) {
    return {
      body: "OPERATION FAILED : Please provide query param 'title' in the endpoint, Example : /addTodoItem?title=Wake up at 6AM",
    };
  }
  const newTodoItem: TodoItem = {
    title: title,
    done: false,
  };

  todoList.push(newTodoItem);

  return {
    body: "Created New Todo with :" + JSON.stringify(newTodoItem),
  };
}

export async function deleteTodo(
  request: HttpRequest,
  context: InvocationContext
): Promise<HttpResponseInit> {
  const index = Number(request.query.get("index"));
  if (index == null || index == undefined) {
    return {
      body: "OPERATION FAILED : Please provide query param 'index' in the endpoint",
    };
  } else if (index < 0 || index >= todoList.length) {
    return {
      body: "OPERATION FAILED :  Provided index is out of bound",
    };
  }

  //LOGIC
  todoList.splice(index, 1);

  return {
    body: "OPERATION SUCCESS : Deleted Item",
  };
}

app.http("displayTodos", {
  methods: ["GET"],
  authLevel: "anonymous",
  handler: displayTodos,
});

app.http("addTodoItem", {
  methods: ["POST", "GET"],
  authLevel: "anonymous",
  handler: addTodoItem,
});

app.http("deleteTodoItem", {
  methods: ["POST", "GET"],
  authLevel: "anonymous",
  handler: deleteTodo,
});
