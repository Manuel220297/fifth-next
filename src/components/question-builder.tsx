'use client';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, User, Users } from 'lucide-react';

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

interface QuestionBuilderProps {
  question: Question;
  questionIndex: number;
  onUpdate: (question: Question) => void;
  onRemove: () => void;
}

export function QuestionBuilder({ question, questionIndex, onUpdate, onRemove }: QuestionBuilderProps) {
  const addCandidate = () => {
    onUpdate({
      ...question,
      candidates: [...question.candidates, { name: '', party: '', imageUrl: '', bio: '' }],
    });
  };

  const updateCandidate = (index: number, field: keyof Candidate, value: string) => {
    const newCandidates = [...question.candidates];
    newCandidates[index] = { ...newCandidates[index], [field]: value };
    onUpdate({ ...question, candidates: newCandidates });
  };

  const removeCandidate = (index: number) => {
    onUpdate({
      ...question,
      candidates: question.candidates.filter((_, i) => i !== index),
    });
  };

  return (
    <div className='space-y-4'>
      <div className='flex items-start justify-between gap-4'>
        <div className='flex-1 space-y-4'>
          <div className='flex items-center gap-3'>
            <Badge variant='secondary' className='text-sm font-semibold px-3 py-1'>
              Question {questionIndex + 1}
            </Badge>
            <Button
              type='button'
              variant='ghost'
              size='sm'
              onClick={onRemove}
              className='text-destructive hover:text-destructive hover:bg-destructive/10'>
              <Trash2 className='w-4 h-4 mr-1' />
              Remove
            </Button>
          </div>

          <div className='space-y-2'>
            <Label htmlFor={`question-${questionIndex}`} className='text-base font-medium'>
              Question Text
            </Label>
            <Input
              id={`question-${questionIndex}`}
              placeholder='e.g., Who should be the next class president?'
              value={question.question}
              onChange={(e) => onUpdate({ ...question, question: e.target.value })}
              className='h-11'
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor={`limit-${questionIndex}`} className='text-base font-medium'>
              Vote Limit
            </Label>
            <div className='flex items-center gap-3'>
              <Input
                id={`limit-${questionIndex}`}
                type='number'
                min='1'
                value={question.limit}
                onChange={(e) => onUpdate({ ...question, limit: Number.parseInt(e.target.value) || 1 })}
                className='w-24 h-11'
              />
              <span className='text-sm text-muted-foreground'>
                voters can select up to {question.limit} candidate{question.limit !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Candidates */}
      <div className='space-y-3 pt-4'>
        <div className='flex items-center justify-between'>
          <Label className='text-base font-medium flex items-center gap-2'>
            <Users className='w-4 h-4 text-primary' />
            Candidates ({question.candidates.length})
          </Label>
          <Button type='button' onClick={addCandidate} size='sm' variant='outline' className='gap-2 bg-transparent'>
            <Plus className='w-4 h-4' />
            Add Candidate
          </Button>
        </div>

        {question.candidates.length === 0 ? (
          <Card className='border-dashed bg-muted/30'>
            <CardContent className='py-8 text-center'>
              <User className='w-8 h-8 mx-auto mb-2 text-muted-foreground' />
              <p className='text-sm text-muted-foreground'>No candidates added yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className='space-y-3'>
            {question.candidates.map((candidate, candidateIndex) => (
              <Card key={candidateIndex} className='border-border/50 bg-card/50'>
                <CardContent className='pt-6 space-y-4'>
                  <div className='flex items-center justify-between'>
                    <Badge variant='outline' className='font-mono'>
                      Candidate {candidateIndex + 1}
                    </Badge>
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      onClick={() => removeCandidate(candidateIndex)}
                      className='h-8 text-destructive hover:text-destructive hover:bg-destructive/10'>
                      <Trash2 className='w-3.5 h-3.5' />
                    </Button>
                  </div>

                  <div className='grid md:grid-cols-2 gap-4'>
                    <div className='space-y-2'>
                      <Label className='text-sm font-medium'>Name</Label>
                      <Input
                        placeholder='Candidate name'
                        value={candidate.name}
                        onChange={(e) => updateCandidate(candidateIndex, 'name', e.target.value)}
                      />
                    </div>

                    <div className='space-y-2'>
                      <Label className='text-sm font-medium'>Party / Affiliation</Label>
                      <Input
                        placeholder='Optional'
                        value={candidate.party || ''}
                        onChange={(e) => updateCandidate(candidateIndex, 'party', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className='space-y-2'>
                    <Label className='text-sm font-medium'>Photo URL</Label>
                    <Input
                      placeholder='https://example.com/photo.jpg'
                      value={candidate.imageUrl || ''}
                      onChange={(e) => updateCandidate(candidateIndex, 'imageUrl', e.target.value)}
                    />
                  </div>

                  <div className='space-y-2'>
                    <Label className='text-sm font-medium'>Biography</Label>
                    <Textarea
                      placeholder='Brief description of the candidate...'
                      value={candidate.bio || ''}
                      onChange={(e) => updateCandidate(candidateIndex, 'bio', e.target.value)}
                      rows={3}
                      className='resize-none'
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
