import type { EditProfileFormProps } from '../types'
import EditBasic from './edit-basic'
import EditCareer from './edit-career'
import EditIntro from './edit-intro'
import EditSkills from './edit-skills'

const FORMS = { basic: EditBasic, intro: EditIntro, career: EditCareer, skills: EditSkills }

const EditProfileForm = ({ section, p }: EditProfileFormProps) => {
  const Form = FORMS[section] ?? EditBasic
  return <Form p={p} />
}

export default EditProfileForm
