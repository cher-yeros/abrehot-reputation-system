'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { FileText, CheckCircle2, Clock, AlertCircle, Eye } from 'lucide-react';
import { articles } from '@/lib/data';

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    image: '',
  });

  const [submitted, setSubmitted] = useState(false);

  // Get current user's submissions (mock)
  const userSubmissions = articles.filter((article) => article.authorId === 'user1');

  const statusColors = {
    published: 'bg-green-500',
    'needs-edits': 'bg-yellow-500',
    submitted: 'bg-blue-500',
  };

  const statusIcons = {
    published: CheckCircle2,
    'needs-edits': AlertCircle,
    submitted: Clock,
  };

  const statusLabels = {
    published: 'Published',
    'needs-edits': 'Needs Edits',
    submitted: 'Submitted',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to an API
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ title: '', content: '', category: '', image: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Submit Your Article</h1>
        <p className="text-muted-foreground">
          Share your story with our community of readers
        </p>
      </div>

      <Tabs defaultValue="submit" className="space-y-4">
        <TabsList>
          <TabsTrigger value="submit">Submit Article</TabsTrigger>
          <TabsTrigger value="history">Submission History</TabsTrigger>
        </TabsList>

        <TabsContent value="submit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Article Submission Form
              </CardTitle>
              <CardDescription>
                Fill in the details below to submit your article for review
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="title" className="text-sm font-medium">
                    Title *
                  </label>
                  <Input
                    id="title"
                    name="title"
                    placeholder="Enter article title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="category" className="text-sm font-medium">
                    Category *
                  </label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) =>
                      setFormData({ ...formData, category: value })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Technology">Technology</SelectItem>
                      <SelectItem value="Literature">Literature</SelectItem>
                      <SelectItem value="Writing">Writing</SelectItem>
                      <SelectItem value="Culture">Culture</SelectItem>
                      <SelectItem value="Science">Science</SelectItem>
                      <SelectItem value="Arts">Arts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="image" className="text-sm font-medium">
                    Image URL
                  </label>
                  <Input
                    id="image"
                    name="image"
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={formData.image}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="content" className="text-sm font-medium">
                    Content * (Rich Text)
                  </label>
                  <Textarea
                    id="content"
                    name="content"
                    placeholder="Write your article content here..."
                    rows={12}
                    value={formData.content}
                    onChange={handleChange}
                    required
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    You can use markdown formatting for rich text
                  </p>
                </div>

                <div className="flex gap-4">
                  <Button type="button" variant="outline" className="flex-1">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                  <Button type="submit" className="flex-1" disabled={submitted}>
                    {submitted ? 'Submitted!' : 'Submit Article'}
                  </Button>
                </div>

                {submitted && (
                  <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                    <p className="text-sm text-green-800 dark:text-green-200">
                      ✓ Article submitted successfully! It will be reviewed by
                      our editorial team.
                    </p>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Status Indicator */}
          <Card>
            <CardHeader>
              <CardTitle>Submission Status</CardTitle>
              <CardDescription>
                Track the status of your article submissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm font-medium">Pending Review</span>
                  <Badge variant="secondary">Awaiting</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm font-medium">Under Review</span>
                  <Badge variant="secondary">In Progress</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm font-medium">Published</span>
                  <Badge className="bg-green-500 text-white">Live</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Submission History</CardTitle>
              <CardDescription>
                All your article submissions and their current status
              </CardDescription>
            </CardHeader>
            <CardContent>
              {userSubmissions.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No submissions yet. Submit your first article to get started!
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Published</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userSubmissions.map((article) => {
                      const StatusIcon = statusIcons[article.status];
                      return (
                        <TableRow key={article.id}>
                          <TableCell className="font-medium">
                            {article.title}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{article.category}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={`${statusColors[article.status]} text-white flex items-center gap-1 w-fit`}
                            >
                              <StatusIcon className="h-3 w-3" />
                              {statusLabels[article.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {article.submittedAt}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {article.publishedAt || '-'}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
