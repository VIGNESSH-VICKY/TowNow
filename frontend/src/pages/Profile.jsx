function Profile() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>👤 My Profile</h1>

      <div
        style={{
          marginTop: "20px",
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "400px",
        }}
      >
        <h3>User Details</h3>

        <p>Name : Vignesh</p>
        <p>Email : user@example.com</p>
        <p>Phone : 9876543210</p>
        <p>Role : Customer</p>
      </div>
    </div>
  );
}

export default Profile;