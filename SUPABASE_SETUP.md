# Supabase Setup Instructions for H∆D Portfolio

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login and create a new project
3. Note down your project URL and anon key

## 2. Database Schema

Create the following tables in your Supabase database:

### Projects Table
```sql
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  live_url TEXT,
  source_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" ON projects
  FOR SELECT USING (true);
```

### Contact Messages Table
```sql
CREATE TABLE contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public insert access
CREATE POLICY "Allow public insert access" ON contact_messages
  FOR INSERT WITH CHECK (true);
```

## 3. Update Configuration

Replace the placeholder values in `script.js`:

```javascript
const SUPABASE_URL = 'https://your-project-id.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';
```

## 4. Enable Supabase Client

Uncomment these lines in `script.js`:

```javascript
import { createClient } from 'https://cdn.skypack.dev/@supabase/supabase-js@2';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
```

## 5. Add Sample Data

Insert some sample projects:

```sql
INSERT INTO projects (name, description, image_url, live_url, source_url) VALUES
('Neon Portfolio', 'A futuristic portfolio website with glowing animations and particle effects.', 'https://via.placeholder.com/400x200/1a1a2e/a855f7?text=Neon+Portfolio', 'https://example.com', 'https://github.com/example'),
('Flutter Mobile App', 'Cross-platform mobile application built with Flutter and Firebase.', 'https://via.placeholder.com/400x200/1a1a2e/a855f7?text=Flutter+App', 'https://example.com', 'https://github.com/example'),
('UI/UX Design System', 'Comprehensive design system with reusable components and tokens.', 'https://via.placeholder.com/400x200/1a1a2e/a855f7?text=Design+System', 'https://example.com', 'https://github.com/example');
```

## 6. Testing

1. Open your portfolio in a browser
2. Check that projects load from Supabase
3. Test the contact form submission
4. Verify messages appear in your Supabase dashboard

## 7. Customization

- Update project data in your Supabase dashboard
- Modify the skills section in `index.html`
- Replace placeholder images with your actual project screenshots
- Update social media links in the contact section

## 8. Deployment

The portfolio is ready to deploy to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- Surge.sh

Just make sure to update the Supabase configuration before deploying!
