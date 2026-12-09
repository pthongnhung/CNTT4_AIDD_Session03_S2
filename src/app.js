const { tasks } = require('./tasks');
const { weeklyReport, personalReport, workloadReport } = require('./report');

// node src/app.js [ngày] [tên|--workload]: mặc định in báo cáo chung, có tên in báo cáo riêng, có --workload in khối lượng việc đang mở.
const args = process.argv.slice(2);
const isWorkload = args[0] === '--workload' || args[1] === '--workload';
const date = args[0] === '--workload' ? undefined : args[0];
const name = isWorkload ? undefined : args[1];
const now = date ? new Date(date + 'T17:00:00') : new Date();
if (isWorkload) {
  console.log(workloadReport(tasks, now));
} else {
  console.log(name ? personalReport(tasks, now, name) : weeklyReport(tasks, now));
}
