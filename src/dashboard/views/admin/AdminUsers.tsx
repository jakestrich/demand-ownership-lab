import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { MockDataBanner } from "@/dashboard/components/MockDataBanner";
import { useAdminUsers, useAdminClients } from "@/dashboard/hooks/useAdminData";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";

const statusColors: Record<string, string> = {
  active: "bg-green-600/20 text-green-400 border-green-600/30",
  invited: "bg-yellow-600/20 text-yellow-400 border-yellow-600/30",
  disabled: "bg-muted text-muted-foreground",
};

const roleColors: Record<string, string> = {
  admin: "bg-primary/20 text-primary border-primary/30",
  editor: "bg-blue-600/20 text-blue-400 border-blue-600/30",
  viewer: "bg-muted text-muted-foreground",
};

export default function AdminUsers() {
  const { data: usersResult, isLoading: usersLoading } = useAdminUsers();
  const { data: clientsResult } = useAdminClients();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [selectedClients, setSelectedClients] = useState<string[]>([]);
  const [clientRoles, setClientRoles] = useState<Record<string, string>>({});

  const users = usersResult?.data || [];
  const clients = clientsResult?.data || [];

  const handleInvite = () => {
    console.log("Invite user:", { email: inviteEmail, clients: selectedClients, roles: clientRoles });
    toast.success(`Invitation sent to ${inviteEmail}`);
    setInviteOpen(false);
    setInviteEmail("");
    setSelectedClients([]);
    setClientRoles({});
  };

  const toggleClient = (name: string) => {
    setSelectedClients((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  if (usersLoading) {
    return <div className="space-y-6">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 w-full" />)}</div>;
  }

  return (
    <div className="space-y-6">
      <MockDataBanner visible={usersResult?.isMock} />
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">All Users</h3>
        <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Invite User</Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border text-foreground">
            <DialogHeader>
              <DialogTitle>Invite User</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div>
                <Label>Email</Label>
                <Input placeholder="user@company.com" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} className="mt-1" />
              </div>
              <div>
                <Label>Assign to Clients</Label>
                <div className="space-y-2 mt-2">
                  {clients.map((c) => (
                    <div key={c.id} className="flex items-center gap-3">
                      <Checkbox checked={selectedClients.includes(c.name)} onCheckedChange={() => toggleClient(c.name)} />
                      <span className="text-sm flex-1">{c.name}</span>
                      {selectedClients.includes(c.name) && (
                        <Select value={clientRoles[c.name] || "viewer"} onValueChange={(v) => setClientRoles((prev) => ({ ...prev, [c.name]: v }))}>
                          <SelectTrigger className="w-28 h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="editor">Editor</SelectItem>
                            <SelectItem value="viewer">Viewer</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <Button onClick={handleInvite} disabled={!inviteEmail || selectedClients.length === 0} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Send Invite
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="text-sm font-semibold">Name</TableHead>
                  <TableHead className="text-sm font-semibold">Email</TableHead>
                  <TableHead className="text-sm font-semibold">Clients</TableHead>
                  <TableHead className="text-sm font-semibold">Roles</TableHead>
                  <TableHead className="text-sm font-semibold">Last Login</TableHead>
                  <TableHead className="text-sm font-semibold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} className="border-border">
                    <TableCell className="font-medium text-foreground">
                      {user.name}
                      {user.is_super_admin && <Badge className="ml-2 bg-primary/20 text-primary border-primary/30 text-xs">Super Admin</Badge>}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{user.email}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {user.clients.map((c) => (
                          <Badge key={c.name} variant="secondary" className="text-xs">{c.name}</Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {user.clients.map((c) => (
                          <Badge key={`${c.name}-role`} className={`${roleColors[c.role]} text-xs`}>{c.role}</Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDistanceToNow(new Date(user.last_login), { addSuffix: true })}</TableCell>
                    <TableCell>
                      <Badge className={`${statusColors[user.status]} text-xs capitalize`}>{user.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
