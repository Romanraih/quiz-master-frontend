function ProfilePage() {
  const email = localStorage.getItem("email");

  return (
    <div>
      <h1>Welcome, {email}!</h1>
    </div>
  );
}

export default ProfilePage;
