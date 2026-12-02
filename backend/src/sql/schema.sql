SET XACT_ABORT ON;
BEGIN TRANSACTION;

DECLARE @lockResult int;
EXEC @lockResult = sys.sp_getapplock @Resource = N'ChitroKonaSchema', @LockMode = 'Exclusive', @LockTimeout = 10000;
IF @lockResult < 0 THROW 50001, 'Could not lock ChitroKona schema.', 1;

IF OBJECT_ID(N'dbo.Users', N'U') IS NULL
  CREATE TABLE dbo.Users (
    id char(24) NOT NULL PRIMARY KEY,
    name nvarchar(max) NOT NULL,
    email nvarchar(320) NOT NULL UNIQUE,
    phone nvarchar(max) NOT NULL,
    passwordHash varchar(60) NOT NULL,
    role varchar(5) NOT NULL CHECK (role IN ('user', 'admin')),
    address nvarchar(max) NOT NULL CHECK (ISJSON(address) = 1)
  );

IF OBJECT_ID(N'dbo.Stickers', N'U') IS NULL
  CREATE TABLE dbo.Stickers (
    id char(24) NOT NULL PRIMARY KEY,
    title nvarchar(max) NOT NULL,
    category nvarchar(32) NOT NULL,
    details nvarchar(max) NOT NULL CHECK (ISJSON(details) = 1),
    createdAt datetime2(3) NOT NULL DEFAULT SYSUTCDATETIME(),
    updatedAt datetime2(3) NOT NULL DEFAULT SYSUTCDATETIME()
  );

IF OBJECT_ID(N'dbo.Orders', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.Orders (
    id char(24) NOT NULL PRIMARY KEY,
    userId char(24) NULL REFERENCES dbo.Users(id),
    details nvarchar(max) NOT NULL CHECK (ISJSON(details) = 1),
    createdAt datetime2(3) NOT NULL DEFAULT SYSUTCDATETIME(),
    updatedAt datetime2(3) NOT NULL DEFAULT SYSUTCDATETIME()
  );
  CREATE INDEX IX_Orders_User_Created ON dbo.Orders(userId, createdAt DESC);
END;

IF COL_LENGTH(N'dbo.Users', N'resetTokenHash') IS NULL
  ALTER TABLE dbo.Users ADD resetTokenHash char(64) NULL, resetExpiresAt datetime2(3) NULL;

IF OBJECT_ID(N'dbo.Reviews', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.Reviews (
    id char(24) NOT NULL PRIMARY KEY,
    stickerId char(24) NOT NULL REFERENCES dbo.Stickers(id) ON DELETE CASCADE,
    userId char(24) NOT NULL REFERENCES dbo.Users(id),
    body nvarchar(2000) NOT NULL,
    imageType varchar(16) NULL,
    imageData varbinary(max) NULL,
    createdAt datetime2(3) NOT NULL DEFAULT SYSUTCDATETIME(),
    CHECK (
      (imageType IS NULL AND imageData IS NULL) OR
      (imageType IS NOT NULL AND imageType IN ('image/jpeg', 'image/png', 'image/webp')
        AND imageData IS NOT NULL AND DATALENGTH(imageData) BETWEEN 1 AND 3145728)
    )
  );
  CREATE INDEX IX_Reviews_Sticker_Created ON dbo.Reviews(stickerId, createdAt DESC, id DESC);
END;

IF OBJECT_ID(N'dbo.Reports', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.Reports (
    id char(24) NOT NULL PRIMARY KEY,
    userId char(24) NOT NULL REFERENCES dbo.Users(id),
    subject nvarchar(120) NOT NULL,
    message nvarchar(2000) NOT NULL,
    createdAt datetime2(3) NOT NULL DEFAULT SYSUTCDATETIME()
  );
  CREATE INDEX IX_Reports_Created ON dbo.Reports(createdAt DESC, id DESC);
END;

IF OBJECT_ID(N'dbo.Frame', N'U') IS NULL
BEGIN
  CREATE TABLE dbo.Frame (
    id varchar(32) NOT NULL PRIMARY KEY,
    name nvarchar(80) NOT NULL,
    details nvarchar(max) NOT NULL CHECK (ISJSON(details) = 1),
    displayOrder tinyint NOT NULL
  );
END;

INSERT INTO dbo.Frame (id, name, details, displayOrder)
SELECT seed.id, seed.name, seed.details, seed.displayOrder
FROM (VALUES
  (N'classic-black', N'Classic Black Frame', N'{"descriptionBn":"সাধারণ কালো ফ্রেম","categories":["Tabletop Frames","Wall Frames"],"colors":["Black"],"style":"solid","prices":{"4x6":199,"5x7":249,"6x8":279,"8x10":399,"8x12":499,"a4":499,"12x16":649,"a3":749}}', 1),
  (N'classic-white', N'Classic White Frame', N'{"descriptionBn":"সাদা মিনিমাল ডিজাইন","categories":["Tabletop Frames","Wall Frames"],"colors":["White"],"style":"solid","prices":{"4x6":199,"5x7":249,"6x8":279,"8x10":399,"8x12":499,"a4":499,"12x16":649,"a3":749}}', 2),
  (N'natural-wood', N'Natural Wooden Frame', N'{"descriptionBn":"প্রাকৃতিক কাঠের ডিজাইন","categories":["Wooden Frames","Wall Frames","Tabletop Frames"],"colors":["Natural","Brown"],"style":"wood","prices":{"4x6":250,"5x7":305,"6x8":335,"8x10":470,"8x12":575,"a4":575,"12x16":740,"a3":850}}', 3),
  (N'premium-wood', N'Premium Wooden Frame', N'{"descriptionBn":"উন্নত মানের কাঠ ও ফিনিশিং","categories":["Wooden Frames","Wall Frames","Gift Frames"],"colors":["Brown","Black"],"style":"wood","prices":{"4x6":450,"5x7":520,"6x8":560,"8x10":725,"8x12":860,"a4":860,"12x16":1065,"a3":1200}}', 4),
  (N'acrylic', N'Acrylic Frame', N'{"descriptionBn":"স্বচ্ছ ও আধুনিক ডিজাইন","categories":["Acrylic Frames","Tabletop Frames"],"colors":["Clear"],"style":"acrylic","prices":{"4x6":300,"5x7":345,"6x8":375,"8x10":480,"8x12":575,"a4":575,"12x16":710,"a3":800}}', 5),
  (N'golden', N'Golden Decorative Frame', N'{"descriptionBn":"সোনালি কারুকাজ করা ফ্রেম","categories":["Decorative Frames","Wall Frames","Gift Frames"],"colors":["Gold"],"style":"gold","prices":{"4x6":350,"5x7":400,"6x8":430,"8x10":550,"8x12":650,"a4":650,"12x16":800,"a3":900}}', 6),
  (N'floating', N'Floating Frame', N'{"descriptionBn":"ছবি ভাসমান অবস্থায় থাকার মতো ডিজাইন","categories":["Wall Frames","Decorative Frames"],"colors":["Black","White","Natural"],"style":"floating","prices":{"4x6":450,"5x7":500,"6x8":530,"8x10":650,"8x12":750,"a4":750,"12x16":900,"a3":1000}}', 7),
  (N'collage', N'Collage Frame', N'{"descriptionBn":"একসঙ্গে একাধিক ছবি রাখার ফ্রেম","categories":["Collage Frames","Wall Frames","Gift Frames"],"colors":["Black","White"],"style":"collage","prices":{"4x6":500,"5x7":565,"6x8":600,"8x10":755,"8x12":880,"a4":880,"12x16":1075,"a3":1200}}', 8),
  (N'led', N'LED Photo Frame', N'{"descriptionBn":"লাইটযুক্ত ফটো ফ্রেম","categories":["Gift Frames","Decorative Frames","Tabletop Frames"],"colors":["Black","White"],"style":"led","prices":{"4x6":600,"5x7":680,"6x8":730,"8x10":925,"8x12":1090,"a4":1090,"12x16":1335,"a3":1500}}', 9),
  (N'gallery-set', N'Wall Gallery Frame Set', N'{"descriptionBn":"একাধিক ফ্রেমের কম্বো সেট","categories":["Frame Sets","Wall Frames"],"colors":["Black","White","Natural"],"style":"gallery","prices":{"4x6":800,"5x7":955,"6x8":1045,"8x10":1420,"8x12":1725,"a4":1725,"12x16":2190,"a3":2500}}', 10)
) AS seed (id, name, details, displayOrder)
WHERE NOT EXISTS (SELECT 1 FROM dbo.Frame AS f WHERE f.id = seed.id);

IF COL_LENGTH(N'dbo.Frame', N'imageData') IS NULL
BEGIN
  ALTER TABLE dbo.Frame ADD
    imageData varbinary(max) NULL,
    imageType varchar(16) NULL,
    imageSource nvarchar(2048) NULL;

  EXEC(N'ALTER TABLE dbo.Frame ADD CONSTRAINT CK_Frame_Image CHECK (
    (imageData IS NULL AND imageType IS NULL AND imageSource IS NULL) OR
    (imageData IS NOT NULL AND DATALENGTH(imageData) BETWEEN 1 AND 2097152 AND
      imageType IS NOT NULL AND imageType IN (''image/webp'', ''image/jpeg'', ''image/png'') AND imageSource IS NOT NULL)
  )');
END;

IF COL_LENGTH(N'dbo.Users', N'isBlocked') IS NULL
  ALTER TABLE dbo.Users ADD isBlocked bit NOT NULL DEFAULT 0;

IF COL_LENGTH(N'dbo.Reports', N'status') IS NULL
  ALTER TABLE dbo.Reports ADD status varchar(12) NOT NULL DEFAULT 'Open'
    CHECK (status IN ('Open', 'Reviewed', 'Resolved'));

IF OBJECT_ID(N'dbo.Coupons', N'U') IS NULL
  CREATE TABLE dbo.Coupons (
    code varchar(32) NOT NULL PRIMARY KEY,
    kind varchar(10) NOT NULL CHECK (kind IN ('fixed','percent')),
    amount decimal(12,2) NOT NULL CHECK (amount > 0),
    expiresOn date NULL,
    minimum decimal(12,2) NOT NULL CHECK (minimum >= 0),
    usageLimit int NULL CHECK (usageLimit > 0),
    usedCount int NOT NULL DEFAULT 0,
    active bit NOT NULL DEFAULT 1
  );

COMMIT TRANSACTION;
