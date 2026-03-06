import React from "react";

export const Footer = ({ completedTasksCount = 0, activeTasksCount = 0 }) => {
    return <>
        {completedTasksCount + activeTasksCount > 0 && (
            <div className="text-center">
                <p className="text-sm text-muted-foreground">
                    {
                        completedTasksCount > 0 && (
                            <>
                                You have completed {completedTasksCount}
                                {
                                    activeTasksCount > 0 && ` and have ${activeTasksCount}. Keep going!`
                                }
                            </>
                        )
                    }
                    {completedTasksCount === 0 && activeTasksCount > 0 && (
                        <>
                            You have {activeTasksCount} active tasks. Let's get them done!
                        </>
                    )}
                </p>
            </div>
        )}
    </>;
};

export default Footer;