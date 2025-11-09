import React from "react";
import { Card } from "./ui/card";
import { Circle } from "lucide-react";

const TaskEmptyState = ({ filter }) => {
  return (
    <Card className="p-8 text-center border-0 bg-gradient-card shadow-custom-md">
      <div className="space-y-3 ">
        <Circle className="mx-auto size-12 text-muted-foreground" />
        <div>
          <h3 className="font-medium text-foreground">
            {filter === "active"
              ? "Không có công việc nào đang làm."
              : filter === "completed"
              ? "Chưa có công việc nào hoàn thành."
              : "Chưa có công việc."}
          </h3>
          <p className="text-sm text-muted-foreground">
            {filter === "all"
              ? "Thêm công việc đầu tiên để bắt đầu!"
              : `Chuyển sang 'Tất cả' để xem công việc khác ${
                  filter === "active" ? "Đã hoàn thành." : "Đang làm."
                }`}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default TaskEmptyState;
