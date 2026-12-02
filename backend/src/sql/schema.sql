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

COMMIT TRANSACTION;
