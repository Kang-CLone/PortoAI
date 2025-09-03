from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db_name = os.environ.get('DB_NAME', 'app')
db = client[db_name]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ----------------------- Base / Health -----------------------
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    await db.status_checks.insert_one(status_obj.model_dump())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**sc) for sc in status_checks]


# ----------------------- Domain Models -----------------------
class Socials(BaseModel):
    github: Optional[str] = None
    linkedin: Optional[str] = None

class Profile(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    role: str
    summary: str
    location: Optional[str] = None
    availability: Optional[str] = None
    email: Optional[str] = None
    socials: Socials = Field(default_factory=Socials)

class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    summary: Optional[str] = None
    location: Optional[str] = None
    availability: Optional[str] = None
    email: Optional[str] = None
    socials: Optional[Socials] = None

class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    tags: List[str] = Field(default_factory=list)
    link: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    tags: Optional[List[str]] = None
    link: Optional[str] = None

class Skill(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    level: int

class SkillUpdate(BaseModel):
    name: Optional[str] = None
    level: Optional[int] = None

class Experience(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    company: str
    role: str
    period: str
    bullets: List[str] = Field(default_factory=list)

class ExperienceUpdate(BaseModel):
    company: Optional[str] = None
    role: Optional[str] = None
    period: Optional[str] = None
    bullets: Optional[List[str]] = None

class Message(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    at: datetime = Field(default_factory=datetime.utcnow)


# ----------------------- Defaults -----------------------
DEFAULT_PROFILE = Profile(
    name="Kang Clone",
    role="Software Engineer / Anak IT",
    summary=(
        "Seorang anak IT yang suka ngoprek, membangun aplikasi web modern, dan mengutamakan"
        " clean code. Fokus di React, FastAPI, dan MongoDB."
    ),
    location="Indonesia",
    availability="Open to Work / Freelance",
    email="kang.clone@example.com",
    socials=Socials(
        github="https://github.com/kangclone",
        linkedin="https://www.linkedin.com/in/kangclone",
    ),
)

DEFAULT_PROJECTS = [
    Project(title="Sistem Absensi RFID", description="Aplikasi absensi karyawan berbasis RFID dengan dashboard real-time dan ekspor laporan.", tags=["React", "FastAPI", "MongoDB"]),
    Project(title="Portal Monitoring Server", description="Monitoring resource server, alerting, dan audit log dengan UI responsif.", tags=["Node.js", "Next.js", "Docker"]),
    Project(title="AI Code Assistant Mini", description="Eksperimen LLM kecil untuk saran refactor dan snippet otomatis di VSCode.", tags=["Python", "LLM", "Extension"]),
]

DEFAULT_SKILLS = [
    Skill(name="JavaScript/TypeScript", level=85),
    Skill(name="React", level=88),
    Skill(name="FastAPI", level=80),
    Skill(name="MongoDB", level=78),
    Skill(name="Docker", level=70),
]

DEFAULT_EXPERIENCE = [
    Experience(company="PT Teknologi Nusantara", role="Frontend Engineer", period="2023 — Sekarang", bullets=[
        "Membangun UI performa tinggi dengan React + Tailwind",
        "Integrasi API dan optimasi bundle size",
    ]),
    Experience(company="Freelance", role="Fullstack Developer", period="2021 — 2023", bullets=[
        "Bangun dashboard analitik, auth, dan CRUD end-to-end",
        "Deploy ke Docker/Kubernetes sederhana",
    ]),
]


# ----------------------- Helpers -----------------------
async def ensure_bootstrap():
    # Profile singleton
    prof = await db.profiles.find_one({})
    if not prof:
        await db.profiles.insert_one(DEFAULT_PROFILE.model_dump())
    # Projects
    if await db.projects.count_documents({}) == 0:
        await db.projects.insert_many([p.model_dump() for p in DEFAULT_PROJECTS])
    # Skills
    if await db.skills.count_documents({}) == 0:
        await db.skills.insert_many([s.model_dump() for s in DEFAULT_SKILLS])
    # Experience
    if await db.experience.count_documents({}) == 0:
        await db.experience.insert_many([e.model_dump() for e in DEFAULT_EXPERIENCE])


@app.on_event("startup")
async def on_startup():
    await ensure_bootstrap()


# ----------------------- Profile -----------------------
@api_router.get("/profile", response_model=Profile)
async def get_profile():
    doc = await db.profiles.find_one({})
    if not doc:
        await db.profiles.insert_one(DEFAULT_PROFILE.model_dump())
        doc = await db.profiles.find_one({})
    return Profile(**doc)

@api_router.put("/profile", response_model=Profile)
async def update_profile(payload: ProfileUpdate):
    doc = await db.profiles.find_one({})
    if not doc:
        doc = DEFAULT_PROFILE.model_dump()
        await db.profiles.insert_one(doc)
    merged = {**doc, **{k: v for k, v in payload.model_dump(exclude_none=True).items()}}
    await db.profiles.update_one({"id": doc["id"]}, {"$set": merged})
    return Profile(**merged)


# ----------------------- Projects -----------------------
@api_router.get("/projects", response_model=List[Project])
async def list_projects():
    docs = await db.projects.find().sort("created_at", -1).to_list(1000)
    return [Project(**d) for d in docs]

@api_router.post("/projects", response_model=Project, status_code=201)
async def create_project(payload: Project):
    new_doc = payload.model_dump()
    await db.projects.insert_one(new_doc)
    return Project(**new_doc)

@api_router.put("/projects/{pid}", response_model=Project)
async def update_project(pid: str, payload: ProjectUpdate):
    doc = await db.projects.find_one({"id": pid})
    if not doc:
        raise HTTPException(status_code=404, detail="Project not found")
    merged = {**doc, **{k: v for k, v in payload.model_dump(exclude_none=True).items()}}
    await db.projects.update_one({"id": pid}, {"$set": merged})
    return Project(**merged)

@api_router.delete("/projects/{pid}", status_code=204)
async def delete_project(pid: str):
    await db.projects.delete_one({"id": pid})
    return None


# ----------------------- Skills -----------------------
@api_router.get("/skills", response_model=List[Skill])
async def list_skills():
    docs = await db.skills.find().to_list(1000)
    return [Skill(**d) for d in docs]

@api_router.post("/skills", response_model=Skill, status_code=201)
async def create_skill(payload: Skill):
    await db.skills.insert_one(payload.model_dump())
    return payload

@api_router.put("/skills/{sid}", response_model=Skill)
async def update_skill(sid: str, payload: SkillUpdate):
    doc = await db.skills.find_one({"id": sid})
    if not doc:
        raise HTTPException(status_code=404, detail="Skill not found")
    merged = {**doc, **{k: v for k, v in payload.model_dump(exclude_none=True).items()}}
    await db.skills.update_one({"id": sid}, {"$set": merged})
    return Skill(**merged)

@api_router.delete("/skills/{sid}", status_code=204)
async def delete_skill(sid: str):
    await db.skills.delete_one({"id": sid})
    return None


# ----------------------- Experience -----------------------
@api_router.get("/experience", response_model=List[Experience])
async def list_experience():
    docs = await db.experience.find().to_list(1000)
    return [Experience(**d) for d in docs]

@api_router.post("/experience", response_model=Experience, status_code=201)
async def create_experience(payload: Experience):
    await db.experience.insert_one(payload.model_dump())
    return payload

@api_router.put("/experience/{eid}", response_model=Experience)
async def update_experience(eid: str, payload: ExperienceUpdate):
    doc = await db.experience.find_one({"id": eid})
    if not doc:
        raise HTTPException(status_code=404, detail="Experience not found")
    merged = {**doc, **{k: v for k, v in payload.model_dump(exclude_none=True).items()}}
    await db.experience.update_one({"id": eid}, {"$set": merged})
    return Experience(**merged)

@api_router.delete("/experience/{eid}", status_code=204)
async def delete_experience(eid: str):
    await db.experience.delete_one({"id": eid})
    return None


# ----------------------- Messages -----------------------
class MessageCreate(BaseModel):
    name: str
    email: str
    message: str

@api_router.post("/messages", response_model=Message, status_code=201)
async def create_message(payload: MessageCreate):
    msg = Message(**payload.model_dump())
    await db.messages.insert_one(msg.model_dump())
    return msg

@api_router.get("/messages", response_model=List[Message])
async def list_messages():
    docs = await db.messages.find().sort("at", -1).to_list(1000)
    return [Message(**d) for d in docs]


# ----------------------- AI (Stubbed until keys provided) -----------------------
class ChatIn(BaseModel):
    sessionId: str
    message: str

class ChatOut(BaseModel):
    sessionId: str
    reply: str
    meta: dict = {}

@api_router.post("/ai/chat", response_model=ChatOut)
async def ai_chat(payload: ChatIn):
    # Simple rule-based stub; replace with provider call when key is provided
    lower = payload.message.lower()
    if "siapa" in lower or "about" in lower:
        doc = await db.profiles.find_one({})
        name = doc.get("name", "Kang Clone") if doc else "Kang Clone"
        reply = f"Halo! Aku {name}. Aku fokus di web modern (React, FastAPI, MongoDB)."
    elif "proyek" in lower or "project" in lower:
        count = await db.projects.count_documents({})
        reply = f"Saat ini ada {count} proyek di portofolio. Ingin ringkasan salah satunya?"
    else:
        reply = "Siap! Tanyakan apa saja tentang profil atau proyek."
    return ChatOut(sessionId=payload.sessionId, reply=reply, meta={"mock": True})

class SummarizeIn(BaseModel):
    title: str
    description: str
    tags: List[str] = []

class SummarizeOut(BaseModel):
    improved: str

@api_router.post("/ai/summarize_project", response_model=SummarizeOut)
async def ai_summarize_project(payload: SummarizeIn):
    improved = (
        f"{payload.title}: {payload.description[:140]}" + ("…" if len(payload.description) > 140 else "") +
        (f" (Tags: {', '.join(payload.tags)})" if payload.tags else "")
    )
    return SummarizeOut(improved=improved)

class ReplyIn(BaseModel):
    name: str
    email: str
    message: str

class ReplyOut(BaseModel):
    draft: str

@api_router.post("/ai/reply_contact", response_model=ReplyOut)
async def ai_reply_contact(payload: ReplyIn):
    draft = (
        f"Halo {payload.name}, terima kasih sudah menghubungi Kang Clone. "
        f"Saya sudah membaca pesanmu: \"{payload.message[:160]}\". "
        "Saya akan meninjau lebih lanjut dan kembali menghubungi dalam 1-2 hari kerja. Salam!"
    )
    return ReplyOut(draft=draft)


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()