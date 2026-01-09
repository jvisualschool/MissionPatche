import React from 'react';
import { motion } from 'framer-motion';
import PatchCard from './PatchCard';

const Timeline = ({ launches, onSelect }) => {
    if (launches.length === 0) {
        return (
            <div className="text-center py-40">
                <p className="text-slate-500 text-xl italic">No missions found matching your search.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {launches.map((launch, index) => (
                <motion.div
                    key={launch.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
                >
                    <PatchCard
                        launch={launch}
                        onClick={() => onSelect(launch)}
                    />
                </motion.div>
            ))}
        </div>
    );
};

export default Timeline;
