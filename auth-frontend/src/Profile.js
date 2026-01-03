function Profile({ email }) {
  return (
    <div className="card slide-up">
      <h2>Welcome 👋</h2>
      <p className="welcome-text">{email}</p>
    </div>
  );
}

export default Profile;
