# Flowers App

## Supabase setup

This project uses Supabase for all arrangement data. Create a `.env.local` file and add:

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=service-role-key # required for POST/PUT/DELETE
```

`SUPABASE_SERVICE_ROLE_KEY` must be configured before any write endpoints will work. Run `npm install` after changing dependencies.

## API surface

| Endpoint | Method | Description |
| --- | --- | --- |
| `/api/arrangements` | `GET` | Returns up to 12 arrangements (public anon key is sufficient). |
| `/api/arrangements` | `POST` | Creates a new arrangement. Requires the service-role key. |
| `/api/arrangements/:id` | `PUT` | Updates an existing arrangement by UUID. Requires the service-role key. |
| `/api/arrangements/:id` | `DELETE` | Deletes an arrangement by UUID. Requires the service-role key. |

### Request body schema

```json
{
  "name": "Romantic Rose Garden",
  "description": "Optional long-form copy",
  "price": 129.99,
  "mainImageUrl": "https://example.com/image.jpg",
  "featured": true,
  "tags": ["anniversary", "roses"]
}
```

`PUT` requests accept the same fields but all are optional; you must send at least one property to update.
