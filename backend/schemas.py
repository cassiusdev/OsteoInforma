from pydantic import BaseModel
from typing import Optional

# --- User Schemas ---
class UserBase(BaseModel):
    email: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True

# --- Law Schemas ---
class LawBase(BaseModel):
    title: str
    description: str
    category: str
    official_link: Optional[str] = None

class LawCreate(LawBase):
    pass

class Law(LawBase):
    id: int

    class Config:
        from_attributes = True

# --- Instruction Schemas ---
class InstructionBase(BaseModel):
    title: str
    steps: str
    required_documents: str
    city: str = "Campo Bom"

class InstructionCreate(InstructionBase):
    pass

class Instruction(InstructionBase):
    id: int

    class Config:
        from_attributes = True

# --- Auth Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
