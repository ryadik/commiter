/**
 * Represents a logical group of files and its corresponding commit message.
 */
export interface CommitGroup {
  /**
   * Array of file paths included in this commit group.
   */
  files: string[];
  
  /**
   * The semantic commit message generated for these files.
   */
  message: string;
}
