-- Keep posts_fts in sync at the SQL level, so posts written by any path
-- (admin API, seed SQL, manual fixes) are searchable. The API also re-syncs
-- explicitly after saves; both together net to exactly one FTS row per post.
-- (queries.ts deletes by post_id before inserting.)

CREATE TRIGGER IF NOT EXISTS posts_fts_ai AFTER INSERT ON posts
WHEN NEW.status = 'published'
BEGIN
  INSERT INTO posts_fts (title, excerpt, body_md, post_id)
  VALUES (NEW.title, NEW.excerpt, NEW.body_md, NEW.id);
END;

CREATE TRIGGER IF NOT EXISTS posts_fts_au AFTER UPDATE ON posts
BEGIN
  DELETE FROM posts_fts WHERE post_id = OLD.id;
  INSERT INTO posts_fts (title, excerpt, body_md, post_id)
  SELECT NEW.title, NEW.excerpt, NEW.body_md, NEW.id
  WHERE NEW.status = 'published';
END;

CREATE TRIGGER IF NOT EXISTS posts_fts_ad AFTER DELETE ON posts
BEGIN
  DELETE FROM posts_fts WHERE post_id = OLD.id;
END;

-- Backfill for posts that existed before the triggers.
INSERT INTO posts_fts (title, excerpt, body_md, post_id)
SELECT title, excerpt, body_md, id FROM posts WHERE status = 'published'
  AND id NOT IN (SELECT post_id FROM posts_fts);
