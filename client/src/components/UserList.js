import '../styles/user-list.css';

function UserList({ users, currentUserName }) {
  return (
    <section className="user-list">
      <div className="user-list__header">
        <h3>Користувачі онлайн</h3>
        <span>{users.length}</span>
      </div>

      {users.length === 0 ? (
        <p className="user-list__empty">Немає активних користувачів.</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li
              className={user.name === currentUserName ? 'user-list__item user-list__item--self' : 'user-list__item'}
              key={user.id}
            >
              <span className="user-list__dot" />
              <span>{user.name}</span>
              {user.name === currentUserName ? <strong>Ви</strong> : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default UserList;
