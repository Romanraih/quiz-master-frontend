import "../src/css/userInformation.css"
function UserInformation({
  id,
  name,
  email,
}: {
  id: string;
  name: string;
  email?: string;
}) {
  return (
    
        <div className="user-list">
        <p>User Id: {id}</p>
        <p>Name : {name}</p>
        {email ? <p>Email : {email}</p> : <p>No Email Found</p>}
      </div>
  );
}

export default UserInformation;