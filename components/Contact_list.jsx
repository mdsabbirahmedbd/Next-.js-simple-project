import { getContacts, updateContact } from "@/action";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Mail } from "lucide-react";
import { Button } from "./ui/button";

const ContactList = async () => {
  const contacts = await getContacts();
  console.log(contacts);
  return (
    <div className="space-y-4 my-5  p-8 border rounded ">
      <div className="flex justify-between items-center">
        <h1>Contact List</h1>
        <Badge variant={"secondary"}>{contacts.length}</Badge>
      </div>

      {contacts.length === 0 ? (
        <Card>
          <CardContent
            className={"flex flex-col py-12 justify-center items-center"}
          >
            <Mail className={"h-12 w-12 text-muted-foreground mb-4"} />
            <h1 className="text-lg">No Message</h1>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {contacts.map((contact) => (
            <Card key={contact._id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className={"text-lg"}>
                      {contact.subject}
                    </CardTitle>
                    <p>
                      {" "}
                      From : {contact.name} ({contact.email})
                    </p>
                  </div>
                  <Badge
                    variant={contact.status === "new" ? "default" : "secondary"}
                  >
                    {contact.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-sm">{contact.message}</p>

                <div className="flex items-center justify-between pt-4 border-t">
                  {new Date(contact.createdAt).toLocaleDateString()}

                  <div className="flex gap-2">
                    {contact.status === "new" && (
                      <form
                        action={async () => {
                          "use server";
                          await updateContact(contact._id, "read");
                        }}
                      >
                        <Button variant="outline" size="sm" type="submit">
                          Mark As Read
                        </Button>
                      </form>
                    )}
                    {contact.status === "read" && (
                      <form
                        action={async () => {
                          "use server";
                          await updateContact(contact._id, "replied");
                        }}
                      >
                        <Button variant="outline" size="sm" type="submit">
                          Mark As Replied
                        </Button>
                      </form>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
export default ContactList;
