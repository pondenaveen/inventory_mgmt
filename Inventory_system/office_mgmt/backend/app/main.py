from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.utils.exception import NotFoundException


from app.api.user.routes import router as users_router
from app.api.assets.routes import router as asset_router
from app.api.office.routes import router as office_router


app = FastAPI(
    title="Office Asset Management System",
    description="API for Asset management",
    version="0.0.1",
    author="Ponde Naveen",
    author_email=""
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://164.52.197.111:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

app.include_router(users_router, prefix="/users", tags=["Users"])
app.include_router(asset_router, prefix="/assets", tags=["Assets"])
app.include_router(office_router,prefix="/office",tags=["Office"])





# Exception Handlers
@app.exception_handler(NotFoundException)
async def not_found_exception_handler(request, exc: NotFoundException):
    return JSONResponse(
        status_code=404,
        content={"message": f"{exc.item_type} with ID {exc.item_id} not found"},
    )



    
