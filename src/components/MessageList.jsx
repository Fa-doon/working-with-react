const messages = [];

export default function MessagesList() {
  return (
    <div>
      <h2>Messages</h2>
      {messages.length === 0 ? (<p>No new messages</p>) : (
        <ul>
          {messages.map((msg, index) => (
            <li key={index}>{msg}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
