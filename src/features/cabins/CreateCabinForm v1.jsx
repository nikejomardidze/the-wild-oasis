import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createCabin } from "../../services/apiCabins";
import FormRow2 from "../../ui/FormRow";

function CreateCabinForm() {
  const { register, handleSubmit, reset, getValues, formState } = useForm();
  const { errors } = formState;
  console.log(errors);

  const queryClient = useQueryClient();

  const { mutate, isLoading: isCreating } = useMutation({
    mutationFn: createCabin,
    onSuccess: () => {
      toast.sucess("New cabin sucessfully created");
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
      reset();
    },
    onError: (err) => toast.error(err.message),
  });

  function onSubmit(data) {
    mutate({ ...data, image: data.image.at(0) });
  }

  function onError(errors) {
    console.log(errors);
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit, onError)}>
      <FormRow2 label="Cabin name" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          disable={isCreating}
          {...register("name", {
            required: "this fieled is required",
          })}
        />
      </FormRow2>

      <FormRow2 label="Maximum capacity" error={errors?.maxCapaicity?.message}>
        <Input
          type="number"
          id="maxCapacity"
          disable={isCreating}
          {...register("maxCapacity", {
            required: "this fieled is required",
            min: {
              value: 1,
              message: "the capacity should be at least 1",
            },
          })}
        />
      </FormRow2>

      <FormRow2 label="Regular price" error={errors?.regularPrice?.message}>
        <Input
          type="number"
          id="regularPrice"
          disable={isCreating}
          {...register("name", {
            required: "this fieled is required",
            min: {
              value: 1,
              message: "the capacity should be at least 1",
            },
          })}
        />
      </FormRow2>

      <FormRow2 label="Discount" error={errors?.discount?.message}>
        <Input
          type="number"
          id="discount"
          disable={isCreating}
          defaultValue={0}
          {...register("name", {
            required: "this fieled is required",
            validate: (value) =>
              value <= getValues().reglarPrice ||
              "Discound should be less than regular price",
          })}
        />
      </FormRow2>

      <FormRow2
        label="Description for website"
        error={errors?.description?.message}
      >
        <Textarea
          type="number"
          id="description"
          disable={isCreating}
          defaultValue=""
          {...register("name", {
            required: "this fieled is required",
          })}
        />
      </FormRow2>

      <FormRow2 labrl="Cabin photo">
        <FileInput
          id="image"
          accept="image/*"
          {...register("image", {
            required: "this fieled is required",
          })}
        />
      </FormRow2>

      <FormRow2>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" type="reset">
          Cancel
        </Button>
        <Button disabled={isCreating}>Add cabin</Button>
      </FormRow2>
    </Form>
  );
}

export default CreateCabinForm;
