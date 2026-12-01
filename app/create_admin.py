from sqlalchemy import select

from app.database import SessionLocal
from app.modules.users.models import User
from app.authentication.security import password_hash
from app.enums import user_role_enum, record_status_enum


def create_admin():

    db = SessionLocal()

    try:
        print("Session created successfully")

        # Check whether admin already exists
        statement = select(User).where(
            User.login_id == "nithish1"
        )

        existing_user = db.execute(statement).scalar_one_or_none()

        if existing_user:
            print("Admin user already exists")
            return

        user = User(
            name="nithish",
            phone="1234567890",
            email="nithish@gmail.com",
            role='admin',
            login_id="nithish1",
            password_hash=password_hash.hash("nithish@123"),
        )

        db.add(user)
        db.commit()

        print("Admin user created successfully")

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()
        print("Session closed successfully")


if __name__ == "__main__":
    create_admin()