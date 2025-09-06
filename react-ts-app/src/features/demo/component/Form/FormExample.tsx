import React, { useState } from "react";
import { Form, useSubmit } from "react-router-dom";
import { Input } from "../../../../component/formcomponents/Input";
import { Select } from "../../../../component/formcomponents/Select";
import { RadioGroup } from "../../../../component/formcomponents/RadioGroup";
import { Progress } from "../../../../component/formcomponents/Progress";
import { Option } from "../../../../component/formcomponents/Option";
import { Textarea } from "../../../../component/formcomponents/TextareaProps";
import { Title } from "../../../../component/formcomponents/Title";
import Button from "../../../../component/formcomponents/Button";



export default function FormExample() {
  const [progress, setProgress] = useState(40);
  const submit = useSubmit();

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <Title>Registration Form</Title>

      <Form
        onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                console.log("Form submitted:", formData.get("name"));
        }}
      >
        <Input label="Name" type="text" name="name" required />
        <Input label="Email" type="email" name="email" required />
        <Textarea label="About You" name="about" rows={3} />

        <Select label="Country" name="country" defaultValue="">
          <Option value="" disabled>
            Select country
          </Option>
          <Option value="us">USA</Option>
          <Option value="in">India</Option>
        </Select>

        <RadioGroup
          label="Gender"
          name="gender"
          options={[
            { label: "Male", value: "male" },
            { label: "Female", value: "female" },
          ]}
          onChange={(val) => console.log("Selected:", val)}
        />

        <Progress label="Profile Completion" value={progress} max={100} />

        <Button text="Submit" type="submit" />
      </Form>
    </div>
  );
}
