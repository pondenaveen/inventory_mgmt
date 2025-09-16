from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
from fastapi.staticfiles import StaticFiles

from app.utils.exception import NotFoundException
from app.api.floors.routes import router as floors_router
from app.api.meeting_rooms.routes import router as meeting_rooms_router
from app.api.bookings.routes import router as bookings_router
from app.api.user.routes import router as users_router
from app.api.role.routes import router as roles_router

app = FastAPI(
    title="Meeting Room Booking API",
    description="API for booking meeting rooms",
    version="0.0.1",
    author="Dineshkumar Sundaram",
    author_email=""
)

# Include routers
app.include_router(floors_router, prefix="/floors", tags=["Floors"])
app.include_router(meeting_rooms_router, prefix="/meeting_rooms", tags=["Meeting Rooms"])
app.include_router(bookings_router, prefix="/bookings", tags=["Bookings"])
app.include_router(users_router, prefix="/users", tags=["Users"])
app.include_router(roles_router, prefix="/roles", tags=["Roles"])

# Mount the static directory containing the index.html file
app.mount("/", StaticFiles(directory="static"), name="static")

# Exception Handlers
@app.exception_handler(NotFoundException)
async def not_found_exception_handler(request, exc: NotFoundException):
    return JSONResponse(
        status_code=404,
        content={"message": f"{exc.item_type} with ID {exc.item_id} not found"},
    )

# @app.get("/")
# async def get_index():
#     # Return the index.html file
#     return FileResponse("static/index.html")

# Configure CORS if needed
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



