import { IsNotEmpty, IsString } from "class-validator";

export class AddQuestionDto {
    @IsString()
    @IsNotEmpty()
    questionId: string;
}
