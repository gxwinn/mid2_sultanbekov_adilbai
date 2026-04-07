import React from "react";

function UserCard({ user }) {
  return (
    <article className="user-card">
      <img
        className="user-card__image"
        src={user.image}
        alt={`${user.firstName} ${user.lastName}`}
      />
      <div className="user-card__content">
        <h3 className="user-card__title">
          {user.firstName} {user.lastName}
        </h3>
        <p className="user-card__text">Age: {user.age}</p>
        <p className="user-card__text">Email: {user.email}</p>
      </div>
    </article>
  );
}

export default UserCard;
