from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # Database
    database_url: str = "postgresql+asyncpg://portfolio:portfolio@localhost:5432/portfolio"
    database_url_sync: str = "postgresql://portfolio:portfolio@localhost:5432/portfolio"

    # OpenAI
    openai_api_key: str = ""

    # App
    cors_origins: list[str] = ["http://localhost:3000"]
    environment: str = "development"


settings = Settings()
