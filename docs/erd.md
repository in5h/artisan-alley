# Artisan Alley database relationships

```mermaid
erDiagram
    USER ||--o| ARTISAN_PROFILE : has
    USER ||--o{ CUSTOM_REQUEST : submits
    USER ||--o{ FAVOURITE : saves
    ARTISAN_PROFILE ||--o{ CRAFT : creates
    CATEGORY ||--o{ CRAFT : categorizes
    CRAFT ||--o{ CUSTOM_REQUEST : requested_in
    CRAFT ||--o{ FAVOURITE : saved_in
    USER { string id PK
      string email UK
      string role
    }
    ARTISAN_PROFILE { string id PK
      string userId FK
    }
    CATEGORY { string id PK }
    CRAFT { string id PK
      string sellerId FK
      string category FK
    }
    CUSTOM_REQUEST { string id PK
      string userId FK
      string craftId FK
    }
    FAVOURITE { string id PK
      string userId FK
      string craftId FK
    }
```

The many-to-many relationship between users and crafts is implemented by the Favourite join model.
