// import LoginForm from "./loginForm";
import UserList from "./Exercise12/UserList";

const App = () => {
  const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
  ];
  return (
    <div>
      <LoginForm/>
      <UserList/>
    </div>
  );
};

export default App;