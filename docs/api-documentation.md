# REST API Documentation

Base URL: `/api/v1`

## Endpoints

### 1. List Blogs
- **GET** `/blogs`
- **Query Params**: `page` (optional, default `1`), `limit` (optional, default `50`, max `100`)
- **200 OK**:
```json
{
  "success": true,
  "message": "Blogs retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "Sample Post",
      "description": "Full content...",
      "image": "/uploads/blogs/1700000000000-uuid.jpg",
      "publish_date": "2026-12-10",
      "created_at": "2026-12-10T05:00:00.000Z",
      "updated_at": "2026-12-10T05:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 50,
    "totalPages": 1
  }
}
```

### 2. Get Single Blog
- **GET** `/blogs/:id`
- **200 OK**: Returns the blog object in `data`.
- **400 Bad Request**: Invalid ID format.
- **404 Not Found**: Blog post does not exist.

### 3. Create Blog
- **POST** `/blogs`
- **Content-Type**: `multipart/form-data`
- **Fields**: `title` (string, required, max 255), `description` (string, required, max 10000), `publish_date` (`YYYY-MM-DD`, required), `image` (file: JPEG/PNG/WebP, max 5MB, required)
- **201 Created**: Returns created blog in `data`.
- **400 Bad Request** / **413 Payload Too Large** / **415 Unsupported Media Type**: Validation or upload error.

### 4. Update Blog
- **PUT** `/blogs/:id`
- **Content-Type**: `multipart/form-data`
- **Fields**: `title`, `description`, `publish_date`, `image` (optional; preserves existing image if omitted)
- **200 OK**: Returns updated blog in `data`.
- **404 Not Found**: Blog post does not exist.

### 5. Delete Blog
- **DELETE** `/blogs/:id`
- **200 OK**: Deletes the database record and associated image file.
- **404 Not Found**: Blog post does not exist.
