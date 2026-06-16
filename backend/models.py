from sqlalchemy import Boolean, Column, Integer, String, Text
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)

class Law(Base):
    __tablename__ = "laws"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(Text)
    category = Column(String, index=True) # Ex: Federal, Estadual, Municipal
    official_link = Column(String, nullable=True)

class Instruction(Base):
    __tablename__ = "instructions"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    steps = Column(Text) # Passo a passo em Markdown ou texto simples
    required_documents = Column(Text)
    city = Column(String, index=True, default="Campo Bom") # Permite filtrar por cidade
