from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import timedelta
import models, schemas, auth
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="API OsteoInforma")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], # Frontend do NextJS
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Não foi possível validar as credenciais",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = auth.jwt.decode(token, auth.SECRET_KEY, algorithms=[auth.ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
        token_data = schemas.TokenData(email=email)
    except auth.JWTError:
        raise credentials_exception
    user = db.query(models.User).filter(models.User.email == token_data.email).first()
    if user is None:
        raise credentials_exception
    return user

@app.post("/token", response_model=schemas.Token)
def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email ou senha incorretos",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

# --- Rotas Públicas ---
@app.get("/laws", response_model=list[schemas.Law])
def read_laws(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    laws = db.query(models.Law).offset(skip).limit(limit).all()
    return laws

@app.get("/instructions", response_model=list[schemas.Instruction])
def read_instructions(city: str = "Campo Bom", skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    instructions = db.query(models.Instruction).filter(models.Instruction.city == city).offset(skip).limit(limit).all()
    return instructions

# --- Rotas Administrativas ---
@app.post("/laws", response_model=schemas.Law)
def create_law(law: schemas.LawCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_law = models.Law(**law.dict())
    db.add(db_law)
    db.commit()
    db.refresh(db_law)
    return db_law

@app.put("/laws/{law_id}", response_model=schemas.Law)
def update_law(law_id: int, law: schemas.LawCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_law = db.query(models.Law).filter(models.Law.id == law_id).first()
    if not db_law:
        raise HTTPException(status_code=404, detail="Lei não encontrada")
    for key, value in law.dict().items():
        setattr(db_law, key, value)
    db.commit()
    db.refresh(db_law)
    return db_law

@app.delete("/laws/{law_id}")
def delete_law(law_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_law = db.query(models.Law).filter(models.Law.id == law_id).first()
    if not db_law:
        raise HTTPException(status_code=404, detail="Lei não encontrada")
    db.delete(db_law)
    db.commit()
    return {"detail": "Lei removida com sucesso"}

@app.post("/instructions", response_model=schemas.Instruction)
def create_instruction(instruction: schemas.InstructionCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_instruction = models.Instruction(**instruction.dict())
    db.add(db_instruction)
    db.commit()
    db.refresh(db_instruction)
    return db_instruction

@app.put("/instructions/{instruction_id}", response_model=schemas.Instruction)
def update_instruction(instruction_id: int, instruction: schemas.InstructionCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_instruction = db.query(models.Instruction).filter(models.Instruction.id == instruction_id).first()
    if not db_instruction:
        raise HTTPException(status_code=404, detail="Instrução não encontrada")
    for key, value in instruction.dict().items():
        setattr(db_instruction, key, value)
    db.commit()
    db.refresh(db_instruction)
    return db_instruction

@app.delete("/instructions/{instruction_id}")
def delete_instruction(instruction_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_instruction = db.query(models.Instruction).filter(models.Instruction.id == instruction_id).first()
    if not db_instruction:
        raise HTTPException(status_code=404, detail="Instrução não encontrada")
    db.delete(db_instruction)
    db.commit()
    return {"detail": "Instrução removida com sucesso"}

# Rota para criar o primeiro admin (em dev, depois deve ser removida)
@app.post("/setup-admin", response_model=schemas.User)
def create_admin(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email já cadastrado")
    hashed_password = auth.get_password_hash(user.password)
    db_user = models.User(email=user.email, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user
