package com.zoo.exportservice.observer;

public class ConsoleLogger implements LoggingObserver {
    @Override
    public void onAnimalsExport() {
        System.out.println("LOG: Export for animals is being generated");
    }

    @Override
    public void onUsersExport() {
        System.out.println("LOG: Export for users is being generated");
    }
}
