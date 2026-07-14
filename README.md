# sitstay-learning

A small, simplified clone of [trustedhousesitters.com](https://www.trustedhousesitters.com), built
step by step as a learning project covering React, Next.js, Django, and AWS.

## Status

- [x] Django REST API (`backend/`) — a `Listing` model with a read-only API at `/api/listings/`
- [ ] Next.js frontend
- [ ] AWS deployment

## Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_listings
python manage.py runserver
```

API: http://localhost:8000/api/listings/
Admin: http://localhost:8000/admin/ (run `python manage.py createsuperuser` first)
