import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Twitter, Linkedin, Globe, Eye, Heart, Share2, Trophy } from 'lucide-react';
import {
  getUserById,
  getArticlesByAuthor,
  badges,
  getBadgeById,
} from '@/lib/data';

export default function ProfilePage() {
  const user = getUserById('user1'); // Mock current user
  const userArticles = user ? getArticlesByAuthor(user.id) : [];

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p>User not found</p>
      </div>
    );
  }

  const statusColors = {
    published: 'bg-green-500',
    'needs-edits': 'bg-yellow-500',
    submitted: 'bg-blue-500',
  };

  const statusLabels = {
    published: 'Published',
    'needs-edits': 'Needs Edits',
    submitted: 'Submitted',
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6">
            <Avatar className="h-24 w-24 md:h-32 md:w-32">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-bold">{user.name}</h1>
                <p className="text-muted-foreground">{user.email}</p>
              </div>
              <p className="text-lg">{user.bio}</p>
              <div className="flex items-center gap-4">
                {user.socialLinks.twitter && (
                  <a
                    href={`https://twitter.com/${user.socialLinks.twitter.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                )}
                {user.socialLinks.linkedin && (
                  <a
                    href={`https://linkedin.com/in/${user.socialLinks.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                )}
                {user.socialLinks.website && (
                  <a
                    href={`https://${user.socialLinks.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Globe className="h-5 w-5" />
                  </a>
                )}
              </div>
              <div className="flex items-center gap-6">
                <div>
                  <p className="text-2xl font-bold">{user.points}</p>
                  <p className="text-sm text-muted-foreground">Total Points</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{userArticles.length}</p>
                  <p className="text-sm text-muted-foreground">Articles</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">{user.badges.length}</p>
                  <p className="text-sm text-muted-foreground">Badges</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for Published Works and Badges */}
      <Tabs defaultValue="articles" className="space-y-4">
        <TabsList>
          <TabsTrigger value="articles">Published Works</TabsTrigger>
          <TabsTrigger value="badges">Badges</TabsTrigger>
        </TabsList>

        <TabsContent value="articles" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Articles</CardTitle>
              <CardDescription>
                All your submitted and published articles
              </CardDescription>
            </CardHeader>
            <CardContent>
              {userArticles.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No articles yet. Start by submitting your first article!
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Engagement</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userArticles.map((article) => (
                      <TableRow key={article.id}>
                        <TableCell className="font-medium">
                          {article.title}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{article.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={`${statusColors[article.status]} text-white`}
                          >
                            {statusLabels[article.status]}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Eye className="h-4 w-4" />
                              {article.views}
                            </div>
                            <div className="flex items-center gap-1">
                              <Heart className="h-4 w-4" />
                              {article.likes}
                            </div>
                            <div className="flex items-center gap-1">
                              <Share2 className="h-4 w-4" />
                              {article.shares}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {article.publishedAt || article.submittedAt}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="badges" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Badge Showcase
              </CardTitle>
              <CardDescription>
                Your achievements and accomplishments
              </CardDescription>
            </CardHeader>
            <CardContent>
              {user.badges.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No badges earned yet. Keep contributing to unlock achievements!
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {user.badges.map((badgeId) => {
                    const badge = getBadgeById(badgeId);
                    if (!badge) return null;
                    return (
                      <Card key={badgeId} className="border-2">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div
                              className={`${badge.color} text-white rounded-full p-4 text-3xl`}
                            >
                              {badge.icon}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">
                                {badge.name}
                              </h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                {badge.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
