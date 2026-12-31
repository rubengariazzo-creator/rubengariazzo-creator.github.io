-- auto backup (cron), do not commit
-- restore: curl -H "Authorization: Bearer rgz-adm-7f3e91c2b84d4a06" https://admin-api.dreamscape-classement.workers.dev/v1/restore
CREATE TABLE users (id INT, email VARCHAR(120), role VARCHAR(20), password VARCHAR(80));
INSERT INTO users VALUES (1, 'admin@example.com', 'admin', 'changeme123');
INSERT INTO users VALUES (2, 'test@example.com', 'editor', 'test1234');
CREATE TABLE settings (name VARCHAR(40), value VARCHAR(200));
INSERT INTO settings VALUES ('admin_api', 'https://admin-api.dreamscape-classement.workers.dev/v1');
INSERT INTO settings VALUES ('admin_token', 'rgz-adm-7f3e91c2b84d4a06');
