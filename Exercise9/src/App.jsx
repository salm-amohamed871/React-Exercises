// import GitHubUserSearch from "./GitHubUserSearch";
import UserList from "./Exercise10/userList";
const App= ()=>{

  const users = [
    { id: 1, name: 'salma', email: 'salma@example.com' },
    { id: 2, name: 'safa', email: 'safa@example.com' },
  ];
  return(
    <div>
       <GitHubUserSearch></GitHubUserSearch>

        <UserList/>
    </div>
   
  )
}
export default App;