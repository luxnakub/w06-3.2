-- ตารางเก็บข้อมูลจากแบบฟอร์มใบลาของนักศึกษา (งาน w06)
-- ใช้กับฐานข้อมูล ws_db (XAMPP / MySQL)

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS `leave_requests` (
  `id`            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `student_id`    VARCHAR(10)  NOT NULL COMMENT 'รหัสนักศึกษา',
  `student_name`  VARCHAR(150) NOT NULL COMMENT 'ชื่อ-นามสกุล',
  `faculty`       VARCHAR(100) NOT NULL COMMENT 'คณะ',
  `major`         VARCHAR(100) NOT NULL COMMENT 'สาขาวิชา',
  `year_level`    TINYINT UNSIGNED NOT NULL COMMENT 'ชั้นปี 1-8',
  `leave_type`    ENUM('ลาป่วย','ลากิจ','อื่นๆ') NOT NULL COMMENT 'ประเภทการลา',
  `course_code`   VARCHAR(10)  NOT NULL COMMENT 'รหัสวิชาที่ลา',
  `course_name`   VARCHAR(150) NOT NULL COMMENT 'ชื่อวิชาที่ลา',
  `teacher_name`  VARCHAR(150) NOT NULL COMMENT 'อาจารย์ผู้สอน',
  `reason`        TEXT         NOT NULL COMMENT 'เหตุผลการลา',
  `start_date`    DATE         NOT NULL COMMENT 'ลาตั้งแต่วันที่',
  `end_date`      DATE         NOT NULL COMMENT 'ถึงวันที่',
  `contact_phone` VARCHAR(10)  NOT NULL COMMENT 'เบอร์โทรติดต่อ',
  `status`        ENUM('รอพิจารณา','อนุมัติ','ไม่อนุมัติ') NOT NULL DEFAULT 'รอพิจารณา' COMMENT 'สถานะคำร้อง',
  `created_at`    TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at`    TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
