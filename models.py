from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class StudentBase(BaseModel):
    nombre: str
    apellido: str
    profesion: str
    email: EmailStr
    telefono: str
    institucion: Optional[str] = None
    nivel_experiencia_ia: str
    motivacion: Optional[str] = None

class StudentCreate(StudentBase):
    pass

class StudentUpdate(BaseModel):
    nombre: Optional[str] = None
    apellido: Optional[str] = None
    profesion: Optional[str] = None
    email: Optional[EmailStr] = None
    telefono: Optional[str] = None
    institucion: Optional[str] = None
    nivel_experiencia_ia: Optional[str] = None
    motivacion: Optional[str] = None

class Student(StudentBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True