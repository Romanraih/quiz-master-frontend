import axios from "axios";
import {
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
  
} from "react-hook-form";
import "../../css/CreateQuestionForm.css";
import { useNavigate } from "react-router-dom";

export interface QuestionSetForm {
  title: string;
  questions: {
    questionText: string;
    choices: { text: string; label: string; correctAnswer: boolean }[];
  }[];
}

function CreateQuestionSetForm() {
  const defaultValues: QuestionSetForm = {
    title: "",
    questions: [
      {
        questionText: "",
        choices: [],
      },
    ],
  };

  const methods = useForm({ defaultValues });
  const { watch, register, handleSubmit } = methods;
  const navigate = useNavigate();
  console.log("form values => ", watch());

  const onSubmitHandler = (data: QuestionSetForm) => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .post("http://localhost:3000/api/admin/questionset/create", data, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((res) => {
        alert("Question Set Created Successfully");
        navigate("/questionset/list");
      })
      .catch((err) => {});
  };
  return (
    <div className="container">
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmitHandler)}>
          <div>
          <h1>Make a quiz</h1>
            <label className="title">Subject
            <input className="question-title" {...register("title")} placeholder="Enter Title" />
            </label>
          </div>
          <CreateQuestions />
          <button className="question-btn" type="submit">Create QuestionSet</button>
        </form>
      </FormProvider>
    </div>
  );
}

function CreateQuestions() {
  const { register, control } = useFormContext<QuestionSetForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "questions",
  });

  const AddQuestionHandler = () => {
    append({
      choices: [],
      questionText: "",
    });
  };

  return (
    <div>
      
      {fields?.map((field, index) => {
        const RemoveQuestionHandler = () => {
          remove(index);
        };
        return (
          <div key={index}>
            
            <input className="question-txt"
              {...register(`questions.${index}.questionText`)}
              placeholder="Enter Questions"
            />
            <button className="question-rv-btn" type="button" onClick={RemoveQuestionHandler}>
              Remove
            </button>

            <CreateChoices questionIndex={index} />
          </div>
        );
      })}

      <button type="button" onClick={AddQuestionHandler}>
        Add Questions
      </button>
    </div>
  );
}

function CreateChoices({ questionIndex }: { questionIndex: number }) {
  const { register, control } = useFormContext<QuestionSetForm>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: `questions.${questionIndex}.choices`,
  });

  const AddChoicesHandler = () => {
    append({
      label: fields?.length.toString(),
      text: "",
      correctAnswer: false,
    });
  };
  return (
    <div>
      {fields?.map((field, index) => {
        const RemoveChoiceHandler = () => {
          remove(index);
        };
        return (
          <div key={index}>
            <input
              type="checkbox"
              {...register(
                `questions.${questionIndex}.choices.${index}.correctAnswer`
              )}
            />
            <input className="choice-txt"
              {...register(`questions.${questionIndex}.choices.${index}.text`)}
              placeholder="Enter Choice"
            />
            <button className="remove-btn" type="button" onClick={RemoveChoiceHandler}>
              Remove Choice
            </button>
          </div>
        );
      })}
      <button type="button" onClick={AddChoicesHandler}>
        Add Choices
      </button>
    </div>
  );
}

export default CreateQuestionSetForm;