import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import {Button} from "@/components/ui/button";


export default function Home() {
    return <main className="min-h-screen flex items-center justify-center"> 

<Card className="w-full max-w-md">
  <CardHeader>
    <CardTitle>Hello Add-post </CardTitle>
    <CardDescription>Welcome to ad post</CardDescription>
  </CardHeader>
  <CardFooter className="flex gap-2">
    <div className="flex gap-2">
      <Button> Add Post</Button>
      <Button variant="outline"> Search for newest adds</Button>
    </div>
    
<<<<<<< Updated upstream
=======
    
>>>>>>> Stashed changes
    <p className="text-sm text-muted-foreground">
    All rights reserved </p>

  </CardFooter>
</Card>
</main>
}