import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';

const Dashboard = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4">
      <Card className="w-full max-w-2xl dark:bg-gray-800 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-gray-800 dark:text-gray-100">User Dashboard</CardTitle>
          <CardDescription className="text-gray-500 dark:text-gray-400">
            Welcome to your personalized dashboard. This is a protected route, accessible only when you are signed in.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 dark:text-gray-300">
            Here you can view your order history, manage your profile, and access exclusive content.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
