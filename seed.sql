INSERT INTO users (username, email, password)
VALUES
  ('nishant', 'nishant.nayak@gmail.com', 'Nishant@123'),
  ('admin', 'admin.user@gmail.com', 'Admin#2026'),
  ('rahul', 'rahul.sharma@gmail.com', 'Rahul$456'),
  ('priya', 'priya.patel@gmail.com', 'Priya!789'),
  ('demo', 'demo.account@gmail.com', 'DemoPass@1')
ON CONFLICT (email) DO NOTHING;


INSERT INTO users (username, email, password)
VALUES
  ('nishant', 'nishant.nayak@gmail.com', 'Nishant@123'),
  ('admin', 'admin.user@gmail.com', 'Admin#2026'),
  ('testuser', 'test.account@gmail.com', 'TestPass!99')
ON CONFLICT (email) DO NOTHING;
