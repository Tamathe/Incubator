CREATE TABLE "MeetingAttendance" (
    "id" TEXT NOT NULL,
    "sourceKey" TEXT NOT NULL,
    "sourceMeetingId" TEXT NOT NULL,
    "reportId" TEXT NOT NULL,
    "meetingStartAt" TIMESTAMP(3) NOT NULL,
    "meetingEndAt" TIMESTAMP(3) NOT NULL,
    "email" TEXT,
    "identityId" TEXT,
    "displayName" TEXT NOT NULL,
    "role" TEXT,
    "attendedSeconds" INTEGER NOT NULL DEFAULT 0,
    "firstJoinedAt" TIMESTAMP(3),
    "lastLeftAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MeetingAttendance_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "MeetingAttendance_sourceKey_key"
    ON "MeetingAttendance"("sourceKey");

CREATE INDEX "MeetingAttendance_meetingStartAt_idx"
    ON "MeetingAttendance"("meetingStartAt");

CREATE INDEX "MeetingAttendance_email_meetingStartAt_idx"
    ON "MeetingAttendance"("email", "meetingStartAt");

CREATE INDEX "MeetingAttendance_identityId_meetingStartAt_idx"
    ON "MeetingAttendance"("identityId", "meetingStartAt");
