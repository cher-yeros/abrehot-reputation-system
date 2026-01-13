import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trophy, Medal, Award, Calendar, Star } from 'lucide-react';
import {
  getTopContributors,
  getTopReaders,
  badges,
  users,
} from '@/lib/data';

export default function LeaderboardPage() {
  const topContributors = getTopContributors();
  const topReaders = getTopReaders();
  const allUsers = [...users].sort((a, b) => b.points - a.points);

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Award className="h-5 w-5 text-amber-600" />;
    return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>;
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Trophy className="h-8 w-8" />
          Leaderboard
        </h1>
        <p className="text-muted-foreground">
          Top contributors and readers competing for the top spots
        </p>
      </div>

      <Tabs defaultValue="contributors" className="space-y-4">
        <TabsList>
          <TabsTrigger value="contributors">Top Contributors</TabsTrigger>
          <TabsTrigger value="readers">Top Readers</TabsTrigger>
          <TabsTrigger value="all">All Users</TabsTrigger>
          <TabsTrigger value="challenges">Monthly Challenges</TabsTrigger>
          <TabsTrigger value="badges">Badge Gallery</TabsTrigger>
        </TabsList>

        <TabsContent value="contributors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Contributors</CardTitle>
              <CardDescription>
                Contributors ranked by total points earned
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topContributors.map((contributor, index) => (
                  <div
                    key={contributor.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10">
                        {getRankIcon(index + 1)}
                      </div>
                      <Avatar>
                        <AvatarImage src={contributor.avatar} alt={contributor.name} />
                        <AvatarFallback>{contributor.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{contributor.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {contributor.bio.substring(0, 50)}...
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{contributor.points}</p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="readers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Readers</CardTitle>
              <CardDescription>
                Readers ranked by engagement and activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topReaders.map((reader, index) => (
                  <div
                    key={reader.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10">
                        {getRankIcon(index + 1)}
                      </div>
                      <Avatar>
                        <AvatarImage src={reader.avatar} alt={reader.name} />
                        <AvatarFallback>{reader.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{reader.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {reader.bio.substring(0, 50)}...
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">{reader.points}</p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Users Leaderboard</CardTitle>
              <CardDescription>
                Complete ranking of all platform users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Badges</TableHead>
                    <TableHead className="text-right">Points</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allUsers.map((user, index) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getRankIcon(index + 1)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {user.badges.slice(0, 3).map((badgeId) => {
                            const badge = badges.find((b) => b.id === badgeId);
                            return badge ? (
                              <span key={badgeId} className="text-lg" title={badge.name}>
                                {badge.icon}
                              </span>
                            ) : null;
                          })}
                          {user.badges.length > 3 && (
                            <span className="text-xs text-muted-foreground">
                              +{user.badges.length - 3}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        {user.points}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="challenges" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Monthly Challenges
              </CardTitle>
              <CardDescription>
                Special challenges and competitions for this month
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Card className="border-2 border-primary">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>January Writing Challenge</CardTitle>
                    <Badge className="bg-primary">Active</Badge>
                  </div>
                  <CardDescription>
                    Submit 3 articles this month to earn bonus points
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>1/3 articles</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: '33%' }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Ends in 15 days
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Reader Engagement Challenge</CardTitle>
                    <Badge variant="secondary">Upcoming</Badge>
                  </div>
                  <CardDescription>
                    Read 20 articles and complete 5 games this month
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>0/20 articles, 0/5 games</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-muted-foreground h-2 rounded-full" style={{ width: '0%' }} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Starts February 1st
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>QR Code Scavenger Hunt</CardTitle>
                    <Badge variant="secondary">Upcoming</Badge>
                  </div>
                  <CardDescription>
                    Scan 10 QR codes from magazine issues to unlock special badge
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>0/10 codes</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-muted-foreground h-2 rounded-full" style={{ width: '0%' }} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Starts February 1st
                    </p>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="badges" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Badge Gallery
              </CardTitle>
              <CardDescription>
                All available badges you can earn on the platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {badges.map((badge) => (
                  <Card key={badge.id} className="border-2">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div
                          className={`${badge.color} text-white rounded-full p-4 text-3xl flex-shrink-0`}
                        >
                          {badge.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1">
                            {badge.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {badge.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
