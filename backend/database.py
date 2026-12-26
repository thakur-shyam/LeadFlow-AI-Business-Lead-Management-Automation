import os

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

load_dotenv()

# Local dev ke liye default SQLite; Vercel serverless par /tmp writable hai (production mein PostgreSQL DATABASE_URL use karein)
default_sqlite = (
    "sqlite:////tmp/leadflow.db" if os.getenv("VERCEL") else "sqlite:///./leadflow.db"
)
DATABASE_URL = os.getenv("DATABASE_URL", default_sqlite)

# SQLite ko check_same_thread=False chahiye, PostgreSQL ko nahi
connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(DATABASE_URL, connect_args=connect_args)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
