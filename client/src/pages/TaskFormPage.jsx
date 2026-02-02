import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { Button, Card, Input, Label } from "../components/ui";
import { useTasks } from "../context/tasksContext";
import { Textarea } from "../components/ui/Textarea";
import { useForm } from "react-hook-form";

dayjs.extend(utc);

export function TaskFormPage() {
  const { createTask, getTask, updateTask } = useTasks();
  const navigate = useNavigate();
  const params = useParams();

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const appointmentData = {
        ...data,
        date: dayjs.utc(data.date).format(),
      };

      if (params.id) {
        updateTask(params.id, appointmentData);
      } else {
        createTask(appointmentData);
      }

      navigate("/tasks");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const loadAppointment = async () => {
      if (params.id) {
        const task = await getTask(params.id);
        setValue("title", task.title);
        setValue("description", task.description);
        setValue(
          "date",
          task.date ? dayjs(task.date).utc().format("YYYY-MM-DD") : ""
        );
      }
    };
    loadAppointment();
  }, []);

  return (
    <div className="h-[calc(100vh-100px)] flex items-center justify-center">
      <Card>
        <h1 className="text-2xl font-bold mb-4">
          {params.id ? "Edit Appointment" : "New Appointment"}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Label htmlFor="title">Appointment Title</Label>
          <Input
            type="text"
            placeholder="e.g. Dentist Consultation"
            {...register("title", { required: true })}
          />
          {errors.title && (
            <p className="text-red-500 text-sm">Title is required</p>
          )}

          <Label htmlFor="description">Appointment Notes</Label>
          <Textarea
            rows="3"
            placeholder="Doctor name, reason for visit, notes..."
            {...register("description")}
          />

          <Label htmlFor="date">Appointment Date</Label>
          <Input type="date" {...register("date", { required: true })} />
          {errors.date && (
            <p className="text-red-500 text-sm">Date is required</p>
          )}

          <Button className="mt-4 w-full">
            Save Appointment
          </Button>
        </form>
      </Card>
    </div>
  );
}
