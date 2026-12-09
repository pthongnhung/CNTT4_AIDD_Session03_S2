# Nhật ký giao việc S2 — Báo cáo khối lượng việc đang mở (`--workload`)

## Trước khi giao

### Việc nhỏ tự chọn
Thêm chế độ xem **báo cáo khối lượng việc đang mở theo từng người** (`--workload`) cho ứng dụng Todo, giúp chị Linh nhìn nhanh mỗi thành viên đang gánh bao nhiêu việc chưa xong (và trong đó có bao nhiêu việc quá hạn) để cân bằng phân công. Việc này độc lập và khác hoàn toàn với các việc trong ngân hàng bài tập (gom `line`/tiêu đề `Sắp đến hạn`, thêm `- Không có việc nào` cho báo cáo riêng, thêm phần `Việc chưa giao:` ở cuối báo cáo chung, chuẩn hóa tên người nhập).

### Câu hỏi người mới hỏi trước khi giao và câu trả lời (bạn cùng lớp đóng vai chị Linh)
1. **Hỏi:** Việc đã hoàn thành (`done: true`, ví dụ `T4` của Hà) có tính vào khối lượng việc đang mở không?
   - **Chị Linh trả lời:** Không, chỉ đếm việc chưa xong (`!t.done`).
2. **Hỏi:** Nếu một thành viên không có việc nào đang mở thì có hiện tên trong báo cáo không?
   - **Chị Linh trả lời:** Có, vẫn liệt kê đủ cả 4 thành viên trong `src/team.js` (`An`, `Bình`, `Hà`, `Nam`) với số `0` để biết ai đang rảnh.
3. **Hỏi:** Việc chưa gán người phụ trách (`owner: null`, như `T6`) xử lý thế nào?
   - **Chị Linh trả lời:** Gom vào một dòng `- Chưa giao: ...` đặt ở cuối danh sách, giống cách `overdueByOwner` đang làm.
4. **Hỏi:** Thứ tự sắp xếp các thành viên trong báo cáo ra sao?
   - **Chị Linh trả lời:** Sắp giảm dần theo số việc đang mở; nếu bằng nhau thì giảm dần theo số việc quá hạn; nếu vẫn bằng nhau thì xếp theo tên tiếng Việt (`localeCompare(..., 'vi')`). Dòng `Chưa giao` luôn nằm cuối.
5. **Hỏi:** Định dạng đầu ra và cách gọi lệnh như thế nào để không ảnh hưởng báo cáo tuần cũ (bảng tính đang đọc 3 dòng đầu) và báo cáo riêng?
   - **Chị Linh trả lời:** Không sửa báo cáo tuần cũ và báo cáo riêng. Thêm cờ `--workload` khi chạy: `node src/app.js [ngày] --workload` (hỗ trợ cả `node src/app.js --workload` theo ngày hiện tại). Dòng đầu ghi `Khối lượng việc đang mở đến <ngày theo vi-VN>`, dòng hai ghi `Tổng đang mở: <n>`, các dòng sau ghi `- <Tên>: <số việc mở> việc (<số quá hạn> quá hạn)`.

### Chuẩn bị repo và bản lưu
- Dựng repo từ `S2/tao_repo.js`: có 1 commit gốc `73f5642` (`Báo cáo riêng: quá hạn và sắp đến hạn (4/4 test)`) và tệp `ban_luu.txt`.
- Kiểm tra `.gitignore`: `git check-ignore ban_luu.txt` trả về `ban_luu.txt` (git bỏ qua bản lưu, `git status --short` sạch).
- Kiểm tra bản gốc trước khi giao: `npm test` đạt `# tests 4`, `# pass 4`, `# fail 0`; đầu ra `node src/app.js 2026-12-11` khớp hoàn toàn với `ban_luu.txt`.

### Chia bước
- **Bước 1:** Thêm hai hàm `workloadByOwner(tasks, now)` và `workloadReport(tasks, now)` trong `src/report.js` và export từ `module.exports`. Chưa sửa `src/app.js`.
- **Bước 2:** Nối cờ `--workload` trong `src/app.js` để gọi `workloadReport(tasks, now)` khi người dùng truyền `--workload`, giữ nguyên hoàn toàn hai lệnh cũ.

## Yêu cầu

Mục tiêu:
Bổ sung chế độ báo cáo khối lượng việc đang mở theo từng người (`--workload`) để nhóm xem tổng số việc chưa xong và số việc quá hạn của từng thành viên và nhóm `Chưa giao`.

Bối cảnh:
Dự án `todo-s2` chạy bằng Node.js (CommonJS) gồm `src/tasks.js` (7 việc `T1`–`T7`), `src/team.js` (`An`, `Bình`, `Hà`, `Nam`), `src/filters.js` (`todayLocal`, `overdue`), `src/report.js` (`weeklyReport`, `personalReport`, `overdueByOwner`, `upcoming`, `groupByOwner`), `src/app.js`, và 4 test có sẵn trong `test/filters.test.js`, `test/report.test.js`. Báo cáo tuần (`node src/app.js 2026-12-11`) đang được bảng tính đọc 3 dòng `Tổng số việc`, `Đã xong`, `Quá hạn`; bản lưu đầu ra chuẩn nằm ở `ban_luu.txt`.

Ràng buộc:
- Chỉ sửa `src/report.js` ở Bước 1 và `src/app.js` ở Bước 2; không sửa `test/filters.test.js`, `test/report.test.js`, `package.json`, `src/tasks.js`, `src/team.js`, `src/filters.js`.
- Giữ nguyên hoàn toàn đầu ra của `node src/app.js 2026-12-11` (khớp `ban_luu.txt`, giữ nguyên 3 dòng bảng tính đọc) và `node src/app.js 2026-12-11 Nam`.
- Không viết thêm tệp test mới, không cài thêm thư viện ngoài.
- Tuân thủ quy ước mã: CommonJS (`require`/`module.exports`), `const`/`let`, so sánh `===`, thụt lề 2 khoảng trắng, tên biến và hàm tiếng Anh, mã UTF-8.

Tiêu chí hoàn thành:
- `npm test` chạy qua 4/4 test (`# tests 4`, `# pass 4`, `# fail 0`), không sửa tệp test cũ.
- `node src/app.js 2026-12-11` cho đầu ra trùng khớp tuyệt đối với `ban_luu.txt`; `node src/app.js 2026-12-11 Nam` và `node src/app.js 2026-12-11 Minh` giữ nguyên như bản gốc.
- `node src/app.js 2026-12-11 --workload` in đúng:
  - Dòng 1: `Khối lượng việc đang mở đến 11/12/2026`
  - Dòng 2: `Tổng đang mở: 6`
  - Các dòng tiếp theo đúng thứ tự: `- Nam: 2 việc (2 quá hạn)`, `- An: 1 việc (1 quá hạn)`, `- Bình: 1 việc (0 quá hạn)`, `- Hà: 1 việc (0 quá hạn)`, `- Chưa giao: 1 việc (1 quá hạn)`.
- `node src/app.js --workload` chạy được với ngày hiện tại mà không báo lỗi.

## Bước 1

- **Lượt gửi 1:** Giao agent thực hiện Bước 1 theo khung bốn phần trên — chỉ thêm `workloadByOwner(tasks, now)` và `workloadReport(tasks, now)` vào `src/report.js`, export qua `module.exports`, không đụng `src/app.js` hay bất kỳ tệp nào khác.
- **Lời báo của agent:** Agent báo đã thêm `workloadByOwner` và `workloadReport` vào cuối `src/report.js`, tái sử dụng `overdue` và `team`, không sửa `weeklyReport`, `personalReport` hay các tệp test, và báo các kiểm tra đều ổn.

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | `tests 4`, `pass 4`, `fail 0` (cả 4 test có sẵn đều qua) | Đạt |
| Diff | `git diff --stat` và `git diff` | Chỉ sửa `src/report.js` (`+26/-1` dòng); thêm `workloadByOwner`, `workloadReport` và cập nhật `module.exports`; không chạm `test/`, `package.json`, `weeklyReport`, `personalReport` | Đạt |
| Chạy ứng dụng (lệnh cũ) | So đầu ra `node src/app.js 2026-12-11` với `ban_luu.txt` và chạy `node src/app.js 2026-12-11 Nam` | `node src/app.js 2026-12-11` khớp `ban_luu.txt` (`0 diff`, giữ nguyên 3 dòng bảng tính đọc); báo cáo riêng của `Nam` giữ nguyên (`Quá hạn: 2`, `T2`, `T3`) | Đạt |
| Chạy ứng dụng (hàm mới) | `node -e "const {tasks}=require('./src/tasks'); const {workloadReport}=require('./src/report'); console.log(workloadReport(tasks, new Date('2026-12-11T17:00:00')));"` | In đúng 7 dòng: `Khối lượng việc đang mở đến 11/12/2026`, `Tổng đang mở: 6`, `Nam: 2 (2 quá hạn)`, `An: 1 (1 quá hạn)`, `Bình: 1 (0 quá hạn)`, `Hà: 1 (0 quá hạn)`, `Chưa giao: 1 (1 quá hạn)` | Đạt |

- **Quyết định Bước 1:** Đạt tất cả 3 nguồn bằng chứng. Commit vào git: `49b1bc2 Bước 1: thêm hàm workloadByOwner và workloadReport (4/4 test)`.

## Bước 2

- **Lượt gửi 2:** Giao agent thực hiện Bước 2 — chỉ sửa `src/app.js` để nạp `workloadReport` từ `./report`, hỗ trợ cờ `--workload` (`node src/app.js [ngày] --workload` và `node src/app.js --workload`), giữ nguyên hoàn toàn nhánh báo cáo chung và báo cáo riêng.
- **Lời báo của agent:** Agent báo đã cập nhật `src/app.js` để bắt cờ `--workload` ở tham số thứ nhất hoặc thứ hai, gọi `workloadReport(tasks, now)`, và giữ nguyên các nhánh lệnh cũ.

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | `tests 4`, `pass 4`, `fail 0` (cả 4 test cũ qua, tệp test không đổi) | Đạt |
| Diff | `git diff --stat` và `git diff` | Chỉ sửa `src/app.js` (`+11/-4` dòng); thêm nhánh `if (isWorkload)` gọi `workloadReport(tasks, now)`, nhánh `else` giữ nguyên `personalReport` và `weeklyReport` | Đạt |
| Chạy ứng dụng (lệnh cũ) | So đầu ra `node src/app.js 2026-12-11` với `ban_luu.txt`; chạy `node src/app.js 2026-12-11 Nam` và `node src/app.js 2026-12-11 Minh` | `node src/app.js 2026-12-11` khớp `ban_luu.txt` (`0 diff`); `Nam` in đúng 2 việc quá hạn; `Minh` in `Không có ai tên Minh trong nhóm` | Đạt |
| Chạy ứng dụng (lệnh mới) | `node src/app.js 2026-12-11 --workload` và `node src/app.js --workload` | Với `2026-12-11 --workload` in đúng 7 dòng tiêu chí (`Tổng đang mở: 6`, `Nam: 2 việc (2 quá hạn)` ... `Chưa giao: 1 việc (1 quá hạn)`); với `--workload` không truyền ngày dùng ngày hệ thống (`9/12/2026`) chạy bình thường | Đạt |

- **Quyết định Bước 2:** Đạt tất cả 3 nguồn bằng chứng. Commit vào git: `7112797 Bước 2: nối cờ --workload trong src/app.js (4/4 test)`.

## Sau khi duyệt

- **Kiểm tra tổng thể repo `todo-s2`:**
  - Các tệp cấm sửa (`test/filters.test.js`, `test/report.test.js`, `package.json`, `src/tasks.js`, `src/team.js`, `src/filters.js`) còn nguyên vẹn so với commit gốc `73f5642`.
  - Ba dòng bảng tính đọc (`Tổng số việc: 7`, `Đã xong: 1`, `Quá hạn: 4`) và toàn bộ báo cáo tuần `node src/app.js 2026-12-11` khớp hoàn toàn với `ban_luu.txt`.
  - `npm test` đạt `tests 4`, `pass 4`, `fail 0`.
  - `ban_luu.txt` vẫn nằm trong thư mục và được `.gitignore` bỏ qua; `git status --short` sạch sau khi commit `nhat_ky.md`; không có khóa hay thông tin tài khoản nào trong repo.
- **Nhận xét sau khi làm đủ quy trình:** Việc hỏi rõ các trường hợp biên trước khi giao (việc đã xong, thành viên 0 việc, `Chưa giao`, thứ tự sắp xếp, cách tránh đụng lệnh cũ) giúp yêu cầu bốn phần chặt chẽ ngay từ đầu, chỉ cần 2 bước và 2 lượt gửi là xong mà không phải sửa đi sửa lại. Kiểm đủ 3 nguồn (test, diff, chạy thật cả lệnh cũ lẫn mới) sau từng bước giúp chắc chắn mỗi commit đều sạch và không phá báo cáo cũ.

Số lượt gửi: 2/4 lượt.
