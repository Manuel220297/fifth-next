'use client';

import type React from 'react';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { DateTimePicker } from '@/components/date-time-picker';
import { QuestionBuilder } from '@/components/question-builder';
import { Calendar, ImageIcon, Mail, Plus, Save } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useAuthStore } from '@/store/authStore';

type Candidate = {
  name: string;
  party?: string;
  imageUrl?: string;
  bio?: string;
};

type Question = {
  question: string;
  limit: number;
  candidates: Candidate[];
};

export function VotingForm() {
  const { user } = useAuthStore();

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(tomorrow);
  const [allowedEmailsInput, setAllowedEmailsInput] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: '',
        limit: 1,
        candidates: [],
      },
    ]);
  };

  const updateQuestion = (index: number, updatedQuestion: Question) => {
    const newQuestions = [...questions];
    newQuestions[index] = updatedQuestion;
    setQuestions(newQuestions);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      title,
      imageUrl,
      description,
      startDate,
      endDate,
      allowedEmailsInput,
      questions,
    });
  };

  return (
    <form onSubmit={handleSubmit} className='space-y-6'>
      {/* Basic Information */}
      <Card className='border-border/50 shadow-sm'>
        <CardHeader>
          <CardTitle className='text-2xl'>Election Details</CardTitle>
          <CardDescription>Configure the basic information for your voting event</CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <div className='space-y-2'>
            <Label htmlFor='title' className='text-base font-medium'>
              Election Title
            </Label>
            <Input
              id='title'
              placeholder='e.g., 2024 Student Council Election'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className='h-11'
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='imageUrl' className='text-base font-medium flex items-center gap-2'>
              <ImageIcon className='w-4 h-4' />
              Banner Image URL
            </Label>
            <Input
              id='imageUrl'
              placeholder='https://example.com/banner.jpg'
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className='h-11'
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='description' className='text-base font-medium'>
              Description
            </Label>
            <Textarea
              id='description'
              placeholder='Provide details about this election...'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className='resize-none'
            />
          </div>
        </CardContent>
      </Card>

      {/* Date & Time */}
      <Card className='border-border/50 shadow-sm'>
        <CardHeader>
          <CardTitle className='text-2xl flex items-center gap-2'>
            <Calendar className='w-5 h-5 text-primary' />
            Voting Period
          </CardTitle>
          <CardDescription>Set when voting opens and closes</CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <div className='grid md:grid-cols-2 gap-6'>
            <div className='space-y-2'>
              <Label className='text-base font-medium'>Start Date & Time</Label>
              <DateTimePicker date={startDate} setDate={setStartDate} />
            </div>

            <div className='space-y-2'>
              <Label className='text-base font-medium'>End Date & Time</Label>
              <DateTimePicker date={endDate} setDate={setEndDate} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Access Control */}
      <Card className='border-border/50 shadow-sm'>
        <CardHeader>
          <CardTitle className='text-2xl flex items-center gap-2'>
            <Mail className='w-5 h-5 text-primary' />
            Access Control
          </CardTitle>
          <CardDescription>Restrict voting to specific email addresses (optional)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='space-y-2'>
            <Label htmlFor='allowedEmails' className='text-base font-medium'>
              Allowed Email Address Domains
            </Label>
            <Textarea
              id='allowedEmails'
              placeholder='Enter email address domains, seperated by comma (,) Example: @gmail.com, @asiatech.edu.ph'
              value={allowedEmailsInput}
              onChange={(e) => setAllowedEmailsInput(e.target.value)}
              rows={5}
              className='resize-none font-mono text-sm'
            />
            <p className='text-sm text-muted-foreground'>
              Leave empty to allow anyone to vote, or enter one email comma
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Questions */}
      <Card className='border-border/50 shadow-sm'>
        <CardHeader>
          <div className='flex items-center justify-between'>
            <div>
              <CardTitle className='text-2xl'>Ballot Questions</CardTitle>
              <CardDescription>Add questions and candidates for your election</CardDescription>
            </div>
            <Button type='button' onClick={addQuestion} size='sm' className='gap-2'>
              <Plus className='w-4 h-4' />
              Add Question
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {questions.length === 0 ? (
            <div className='text-center py-12 border-2 border-dashed border-border rounded-lg'>
              <div className='flex flex-col items-center gap-3'>
                <div className='w-12 h-12 rounded-full bg-muted flex items-center justify-center'>
                  <Plus className='w-6 h-6 text-muted-foreground' />
                </div>
                <div>
                  <p className='text-sm font-medium text-foreground'>No questions yet</p>
                  <p className='text-sm text-muted-foreground'>
                    Click "Add Question" to create your first ballot question
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className='space-y-6'>
              {questions.map((question, index) => (
                <div key={index}>
                  {index > 0 && <Separator className='my-6' />}
                  <QuestionBuilder
                    question={question}
                    questionIndex={index}
                    onUpdate={(updated) => updateQuestion(index, updated)}
                    onRemove={() => removeQuestion(index)}
                  />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Submit */}
      <div className='flex justify-end gap-3 pt-4'>
        <Button type='submit' size='lg' className='gap-2'>
          <Save className='w-4 h-4' />
          Create Election
        </Button>
      </div>
    </form>
  );
}
